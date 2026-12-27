import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../../../services/products/product.service';

@Component({
  selector: 'app-california-scents',
  imports: [AsyncPipe, CurrencyPipe, RouterLink],
  templateUrl: './california-scents.html',
  styleUrl: './california-scents.css',
})
export class CaliforniaScentsComponent {
  private readonly productService = inject(ProductService);

  protected readonly products$ = this.productService.getAllCaliforniaScents();

  protected formatLabel(value: string): string {
    return value
      .split('_')
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');
  }
}
