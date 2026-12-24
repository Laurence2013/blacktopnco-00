import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { MOCK_CALIFORNIA_SCENTS_PRODUCTS } from '../data/california-scents.mock';
import { CaliforniaScentsProduct } from '../interfaces/california-scents.interface';
import { CaliforniaScentsProductSchema } from '../schemas/california-scents.schema';
import { ProductDataService } from './product-data.service';

describe('ProductDataService', () => {
  let service: ProductDataService;

  const validNewProduct: CaliforniaScentsProduct = {
    id: 'california-scents-golden-state-delight-42g',
    slug: 'california-scents-golden-state-delight-42g',
    sku: 'CAL-CCS011',
    mpn: 'CCS-011',
    condition: 'new',
    name: 'Golden State Delight',
    brand: 'California Scents',
    countryOfOrigin: 'US',
    category: 'air_freshener',
    subCategory: 'canister',
    priceGbp: 4.99,
    unitSizeValue: 42,
    unitSizeLabel: 'g',
    fulfillmentType: 'direct_stock',
    inStock: true,
    stockQty: 12,
    specs: {
      type: 'air_freshener',
      format: 'canister',
      scentProfile: ['fruity', 'sweet', 'tropical'],
      longevityDays: 60,
      strengthRating: 4,
      spillProof: true,
    },
    ratingAvg: 4.5,
    ratingCount: 18,
    summary:
      'Spill-proof 42g canister with a sweet tropical fruit fragrance lasting up to 60 days.',
    imageUrl: 'https://placehold.co/600x600?text=Golden+State+Delight',
    updatedAt: '2026-12-24T12:00:00.000Z',
    status: 'published',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductDataService);
  });

  describe('getAll()', () => {
    it('emits the initial seeded mock products and all mocks pass schema validation', async () => {
      for (const product of MOCK_CALIFORNIA_SCENTS_PRODUCTS) {
        expect(CaliforniaScentsProductSchema.safeParse(product).success).toBe(true);
      }

      const products = await firstValueFrom(service.getAll());

      expect(products.length).toBe(3);
      expect(products[0].id).toBe('california-scents-coronado-cherry-42g');
    });
  });

  describe('getById()', () => {
    it('returns the matching product when the id exists', async () => {
      const product = await firstValueFrom(
        service.getById('california-scents-newport-new-car-vent-stick'),
      );

      expect(product).toBeDefined();
      expect(product?.name).toBe('Newport New Car');
    });

    it('returns undefined when the id does not exist', async () => {
      const product = await firstValueFrom(service.getById('non-existent-id'));

      expect(product).toBeUndefined();
    });
  });

  describe('create()', () => {
    it('adds a valid product and emits the updated list on products$', async () => {
      const created = await firstValueFrom(service.create(validNewProduct));
      const allProducts = await firstValueFrom(service.products$);

      expect(created.id).toBe(validNewProduct.id);
      expect(allProducts.length).toBe(4);
      expect(allProducts.some((p) => p.id === validNewProduct.id)).toBe(true);
    });

    it('applies Zod defaults when optional defaulted fields are omitted', async () => {
      const {
        condition: _c,
        ratingAvg: _ra,
        ratingCount: _rc,
        status: _s,
        ...minimal
      } = validNewProduct;

      const created = await firstValueFrom(service.create(minimal));

      expect(created.condition).toBe('new');
      expect(created.ratingAvg).toBe(0);
      expect(created.ratingCount).toBe(0);
      expect(created.status).toBe('draft');
    });

    it('rejects an invalid payload without breaking the products$ stream', async () => {
      const invalidPayload = {
        ...validNewProduct,
        priceGbp: -5,
      };

      await expect(firstValueFrom(service.create(invalidPayload))).rejects.toThrow(
        /Invalid product payload/,
      );

      const allProducts = await firstValueFrom(service.products$);
      expect(allProducts.length).toBe(3);
    });

    it('rejects a payload where subCategory does not match specs.format', async () => {
      const mismatchedPayload = {
        ...validNewProduct,
        subCategory: 'spray',
      };

      await expect(firstValueFrom(service.create(mismatchedPayload))).rejects.toThrow(
        /Invalid product payload/,
      );
    });

    it('rejects duplicate product ids', async () => {
      const duplicatePayload = {
        ...validNewProduct,
        id: 'california-scents-coronado-cherry-42g',
        slug: 'california-scents-coronado-cherry-42g',
      };

      await expect(firstValueFrom(service.create(duplicatePayload))).rejects.toThrow(
        /already exists/,
      );
    });
  });

  describe('update()', () => {
    it('updates an existing product and preserves its immutable id', async () => {
      const updated = await firstValueFrom(
        service.update('california-scents-coronado-cherry-42g', {
          id: 'attempted-id-change',
          priceGbp: 5.49,
          stockQty: 10,
        }),
      );
      const stored = await firstValueFrom(service.getById('california-scents-coronado-cherry-42g'));

      expect(updated.id).toBe('california-scents-coronado-cherry-42g');
      expect(updated.priceGbp).toBe(5.49);
      expect(stored?.stockQty).toBe(10);
    });

    it('rejects an update for a missing id', async () => {
      await expect(
        firstValueFrom(service.update('missing-id', { priceGbp: 5.99 })),
      ).rejects.toThrow(/not found/);
    });

    it('rejects an invalid update without mutating existing state', async () => {
      await expect(
        firstValueFrom(
          service.update('california-scents-coronado-cherry-42g', {
            countryOfOrigin: 'usa',
          }),
        ),
      ).rejects.toThrow(/Invalid product update/);

      const stored = await firstValueFrom(service.getById('california-scents-coronado-cherry-42g'));
      expect(stored?.countryOfOrigin).toBe('US');
    });
  });

  describe('delete()', () => {
    it('removes an existing product from products$', async () => {
      await firstValueFrom(service.delete('california-scents-laguna-breeze-hanging'));

      const allProducts = await firstValueFrom(service.products$);
      expect(allProducts.length).toBe(2);
      expect(allProducts.some((p) => p.id === 'california-scents-laguna-breeze-hanging')).toBe(
        false,
      );
    });

    it('rejects deleting a non-existent id', async () => {
      await expect(firstValueFrom(service.delete('missing-id'))).rejects.toThrow(/not found/);
    });
  });
});
