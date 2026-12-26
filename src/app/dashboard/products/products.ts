import { Component, effect, ElementRef, signal, viewChild } from '@angular/core';
import { ProductFormComponent } from './product-form/product-form';
import { ProductService } from '../services/products/product.service';

@Component({
  selector: 'app-products',
  imports: [ProductFormComponent],
  templateUrl: './products.html',
  styleUrl: './products.css',
  host: {
    '(document:keydown.escape)': 'onEscapeKey()',
  },
})
export class ProductsComponent {
  // TODO: Connect RxJS data service here to load product catalogue management data.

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
