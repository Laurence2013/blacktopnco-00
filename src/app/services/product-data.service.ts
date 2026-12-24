import { Service } from '@angular/core';
import { BehaviorSubject, map, Observable, of, throwError } from 'rxjs';
import { MOCK_CALIFORNIA_SCENTS_PRODUCTS } from '../data/california-scents.mock';
import { CaliforniaScentsProduct } from '../interfaces/california-scents.interface';
import { CaliforniaScentsProductSchema } from '../schemas/california-scents.schema';

@Service()
export class ProductDataService {
  private readonly productsSubject = new BehaviorSubject<CaliforniaScentsProduct[]>(
    MOCK_CALIFORNIA_SCENTS_PRODUCTS.map((product) => ({
      ...product,
      specs: { ...product.specs, scentProfile: [...product.specs.scentProfile] },
    })),
  );

  /** Read-only stream of all products */
  readonly products$: Observable<CaliforniaScentsProduct[]> = this.productsSubject.asObservable();

  getAll(): Observable<CaliforniaScentsProduct[]> {
    return this.products$;
  }

  getById(id: string): Observable<CaliforniaScentsProduct | undefined> {
    return this.products$.pipe(map((products) => products.find((product) => product.id === id)));
  }

  create(payload: unknown): Observable<CaliforniaScentsProduct> {
    const parsed = CaliforniaScentsProductSchema.safeParse(payload);

    if (!parsed.success) {
      return throwError(() => new Error(`Invalid product payload: ${parsed.error.message}`));
    }

    const current = this.productsSubject.getValue();
    if (current.some((product) => product.id === parsed.data.id)) {
      return throwError(() => new Error(`Product with id "${parsed.data.id}" already exists.`));
    }

    const newProduct: CaliforniaScentsProduct = parsed.data;
    this.productsSubject.next([...current, newProduct]);
    return of(newProduct);
  }

  update(
    id: string,
    changes: Partial<CaliforniaScentsProduct>,
  ): Observable<CaliforniaScentsProduct> {
    const current = this.productsSubject.getValue();
    const existing = current.find((product) => product.id === id);

    if (!existing) {
      return throwError(() => new Error(`Product with id "${id}" not found.`));
    }

    const candidate = {
      ...existing,
      ...changes,
      id: existing.id, // preserve immutable identifier
      updatedAt: changes.updatedAt ?? new Date().toISOString(),
    };

    const parsed = CaliforniaScentsProductSchema.safeParse(candidate);
    if (!parsed.success) {
      return throwError(() => new Error(`Invalid product update: ${parsed.error.message}`));
    }

    const updatedProduct: CaliforniaScentsProduct = parsed.data;
    this.productsSubject.next(
      current.map((product) => (product.id === id ? updatedProduct : product)),
    );
    return of(updatedProduct);
  }

  delete(id: string): Observable<void> {
    const current = this.productsSubject.getValue();
    const exists = current.some((product) => product.id === id);

    if (!exists) {
      return throwError(() => new Error(`Product with id "${id}" not found.`));
    }

    this.productsSubject.next(current.filter((product) => product.id !== id));
    return of(undefined);
  }
}
