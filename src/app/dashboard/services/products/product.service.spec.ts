import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { MOCK_CALIFORNIA_SCENTS_PRODUCTS } from '../../../data/california-scents.mock';
import { ProductService } from './product.service';

describe('ProductService', () => {
  let service: ProductService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('returns all mock California Scents products as an Observable', async () => {
    const products = await firstValueFrom(service.getAllCaliforniaScents());

    expect(products).toHaveLength(MOCK_CALIFORNIA_SCENTS_PRODUCTS.length);
    expect(products.map((product) => product.id)).toEqual(
      MOCK_CALIFORNIA_SCENTS_PRODUCTS.map((product) => product.id),
    );
    expect(products[0]).not.toBe(MOCK_CALIFORNIA_SCENTS_PRODUCTS[0]);
  });
});
