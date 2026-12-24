import { AsyncPipe, CurrencyPipe, DOCUMENT } from '@angular/common';
import {
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { CaliforniaScentsProduct } from '../interfaces/california-scents.interface';
import { ProductDataService } from '../services/product-data.service';
import { ProductFormComponent } from './product-form/product-form';

@Component({
  selector: 'app-dashboard',
  imports: [AsyncPipe, CurrencyPipe, ProductFormComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
  host: {
    '(document:keydown.escape)': 'onEscapeKey()',
  },
})
export class DashboardComponent {
  private readonly productDataService = inject(ProductDataService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly document = inject(DOCUMENT);

  private readonly dialogPanel = viewChild<ElementRef<HTMLElement>>('dialogPanel');
  private previouslyFocusedElement: HTMLElement | null = null;

  protected readonly products$ = this.productDataService.products$;

  protected readonly isDialogOpen = signal(false);
  protected readonly dialogMode = signal<'create' | 'edit'>('create');
  protected readonly selectedProduct = signal<CaliforniaScentsProduct | null>(null);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly isSubmitting = signal(false);

  protected readonly dialogTitle = computed(() => this.dialogMode() === 'create' ? 'Add Product' : 'Edit Product');

  public constructor() {
    effect(() => {
      const panel = this.dialogPanel();
      if (panel) {
        panel.nativeElement.focus();
      }
    });
  }
  protected openCreateDialog(): void {
    this.captureActiveElement();
    this.errorMessage.set(null);
    this.dialogMode.set('create');
    this.selectedProduct.set(null);
    this.isDialogOpen.set(true);
  }
  protected openEditDialog(product: CaliforniaScentsProduct): void {
    this.captureActiveElement();
    this.errorMessage.set(null);
    this.dialogMode.set('edit');
    this.selectedProduct.set(product);
    this.isDialogOpen.set(true);
  }
  protected closeDialog(): void {
    if (this.isSubmitting()) {
      return;
    }
    this.isDialogOpen.set(false);
    this.selectedProduct.set(null);
    this.errorMessage.set(null);
    this.restoreFocus();
  }
  protected onEscapeKey(): void {
    if (this.isDialogOpen()) {
      this.closeDialog();
    }
  }
  protected onFormSubmitted(payload: Record<string, unknown>): void {
    this.errorMessage.set(null);
    this.isSubmitting.set(true);

    const mode = this.dialogMode();
    const editingProduct = this.selectedProduct();
    const request$ = mode === 'edit' && editingProduct ? this.productDataService.update(
			editingProduct.id,
      payload as Partial<CaliforniaScentsProduct>) : this.productDataService.create(payload);

    request$.pipe(
        finalize(() => this.isSubmitting.set(false)),
        takeUntilDestroyed(this.destroyRef),
      ).subscribe({
        next: () => {
          this.isDialogOpen.set(false);
          this.selectedProduct.set(null);
          this.restoreFocus();
        },
        error: (err: unknown) => {
          this.errorMessage.set(this.extractErrorMessage(err));
        },
      });
  }
  protected onDeleteProduct(product: CaliforniaScentsProduct): void {
    this.errorMessage.set(null);
    this.productDataService.delete(product.id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
			error: (err: unknown) => this.errorMessage.set(this.extractErrorMessage(err))
		});
  }
  private captureActiveElement(): void {
    const active = this.document.activeElement;
    this.previouslyFocusedElement = active instanceof HTMLElement ? active : null;
  }
  private restoreFocus(): void {
    const target = this.previouslyFocusedElement;
    this.previouslyFocusedElement = null;
    if (target && target.isConnected) target.focus()
  }
  private extractErrorMessage(err: unknown): string {
    if (err instanceof Error && err.message) {
      return err.message;
    }
    return 'An unexpected error occurred while saving the product.';
  }
}
