import { Service } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { MOCK_CALIFORNIA_SCENTS_PRODUCTS } from '../data/california-scents.mock';
import { CaliforniaScentsProduct } from '../interfaces/california-scents.interface';

@Service()
export class ProductService {
  private readonly productsSubject = new BehaviorSubject<CaliforniaScentsProduct[]>(
    MOCK_CALIFORNIA_SCENTS_PRODUCTS.map((product) => ({
      ...product,
      specs: { ...product.specs, scentProfile: [...product.specs.scentProfile] },
    })),
  );

  public getAllProducts(): Observable<CaliforniaScentsProduct[]> {
    return this.productsSubject.asObservable();
  }
}
