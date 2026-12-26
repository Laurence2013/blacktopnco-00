import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { Component, effect, ElementRef, inject, signal, viewChild } from '@angular/core';
import { Observable } from 'rxjs';
import { CaliforniaScentsProduct } from '../../interfaces/california-scents.interface';
import { ProductService } from '../product.service';
import { ProductFormComponent } from './product-form/product-form';

@Component({
  selector: 'app-products',
  imports: [AsyncPipe, CurrencyPipe, ProductFormComponent],
  templateUrl: './products.html',
  styleUrl: './products.css',
  host: {
    '(document:keydown.escape)': 'onEscapeKey()',
  },
})
export class ProductsComponent {
  private readonly productService = inject(ProductService);

  protected readonly products$: Observable<CaliforniaScentsProduct[]> = this.productService.getAllProducts();
  protected readonly isCreateModalOpen = signal(false);

  private readonly addProductButton = viewChild<ElementRef<HTMLButtonElement>>('addProductButton');
  private readonly modalDialog = viewChild<ElementRef<HTMLElement>>('modalDialog');

  public constructor() {
    effect(() => {
      if (this.isCreateModalOpen()) {
        this.modalDialog()?.nativeElement.focus();
      }
    });
  }

  protected formatLabel(value: string): string {
    return value
      .split('_')
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');
  }

  protected openCreateModal(): void {
    this.isCreateModalOpen.set(true);
  }

  protected closeCreateModal(): void {
    if (!this.isCreateModalOpen()) {
      return;
    }
    this.isCreateModalOpen.set(false);
    this.addProductButton()?.nativeElement.focus();
  }

  protected onEscapeKey(): void {
    this.closeCreateModal();
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeCreateModal();
    }
  }

  protected onProductSubmitted(_payload: Record<string, unknown>): void {
    // TODO: Connect ProductDataService.create(payload) RxJS stream here when wiring the data layer.
    console.log('Payload: ', _payload);
    this.closeCreateModal();
  }
}
