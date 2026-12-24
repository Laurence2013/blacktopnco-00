import {
  AirFreshenerFormatSchema,
  AirFreshenerSpecsSchema,
  CaliforniaScentsProductSchema,
  ProductConditionSchema,
} from './california-scents.schema';

function createValidProduct(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    id: 'california-scents-coronado-cherry',
    slug: 'california-scents-coronado-cherry',
    sku: 'CS-CHERRY-42G',
    gtin: '0091400001053',
    mpn: 'CCS-001',
    name: 'California Scents Spillproof Organic Coronado Cherry',
    brand: 'California Scents',
    countryOfOrigin: 'US',
    category: 'air_freshener',
    subCategory: 'canister',
    priceGbp: 3.99,
    unitSizeValue: 42,
    unitSizeLabel: 'g',
    fulfillmentType: 'direct_stock',
    inStock: true,
    stockQty: 25,
    stripePriceId: 'price_123456789',
    specs: {
      type: 'air_freshener',
      format: 'canister',
      scentProfile: ['fruity', 'sweet', 'cherry'],
      longevityDays: 60,
      strengthRating: 5,
      spillProof: true,
    },
    summary: 'Long-lasting organic fiber pad canister with rich cherry fragrance.',
    imageUrl: 'https://cdn.blacktopn.co/products/coronado-cherry.webp',
    updatedAt: '2026-12-24T12:00:00Z',
    ...overrides,
  };
}

describe('CaliforniaScentsProductSchema', () => {
  it('should validate a complete California Scents product and apply defaults', () => {
    const result = CaliforniaScentsProductSchema.safeParse(createValidProduct());

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.condition).toBe('new');
      expect(result.data.ratingAvg).toBe(0);
      expect(result.data.ratingCount).toBe(0);
      expect(result.data.status).toBe('draft');
    }
  });

  it('should accept ISO timestamps with timezone offsets', () => {
    const result = CaliforniaScentsProductSchema.safeParse(
      createValidProduct({ updatedAt: '2026-12-24T13:00:00+01:00' }),
    );

    expect(result.success).toBe(true);
  });

  it('should trim string fields and reject whitespace-only values', () => {
    const valid = CaliforniaScentsProductSchema.safeParse(
      createValidProduct({
        name: '  Coronado Cherry  ',
        summary: '  Long-lasting cherry scent for car interiors.  ',
      }),
    );
    expect(valid.success).toBe(true);
    if (valid.success) {
      expect(valid.data.name).toBe('Coronado Cherry');
      expect(valid.data.summary).toBe('Long-lasting cherry scent for car interiors.');
    }

    const whitespaceOnly = CaliforniaScentsProductSchema.safeParse(
      createValidProduct({ summary: '            ' }),
    );
    expect(whitespaceOnly.success).toBe(false);
  });

  it('should reject invalid slugs with leading, trailing, or consecutive hyphens', () => {
    for (const badSlug of ['-leading', 'trailing-', 'double--hyphen', '---', 'Upper-Case']) {
      const result = CaliforniaScentsProductSchema.safeParse(
        createValidProduct({ id: badSlug, slug: badSlug }),
      );
      expect(result.success).toBe(false);
    }
  });

  it('should reject invalid GTIN and countryOfOrigin formats', () => {
    const badGtin = CaliforniaScentsProductSchema.safeParse(createValidProduct({ gtin: 'abc123' }));
    expect(badGtin.success).toBe(false);

    const badCountry = CaliforniaScentsProductSchema.safeParse(
      createValidProduct({ countryOfOrigin: 'uk' }),
    );
    expect(badCountry.success).toBe(false);
  });

  it('should reject non-HTTP URLs for imageUrl and affiliateUrl', () => {
    const badImage = CaliforniaScentsProductSchema.safeParse(
      createValidProduct({ imageUrl: 'javascript:alert(1)' }),
    );
    expect(badImage.success).toBe(false);

    const badAffiliate = CaliforniaScentsProductSchema.safeParse(
      createValidProduct({
        fulfillmentType: 'affiliate',
        affiliateUrl: 'javascript:alert(1)',
      }),
    );
    expect(badAffiliate.success).toBe(false);
  });

  it('should reject when subCategory does not match specs.format', () => {
    const result = CaliforniaScentsProductSchema.safeParse(
      createValidProduct({ subCategory: 'vent_stick' }),
    );

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            path: ['subCategory'],
            message: 'subCategory must match specs.format',
          }),
        ]),
      );
    }
  });

  it('should require affiliateUrl when fulfillmentType is affiliate or both', () => {
    for (const fulfillmentType of ['affiliate', 'both'] as const) {
      const missing = CaliforniaScentsProductSchema.safeParse(
        createValidProduct({ fulfillmentType, affiliateUrl: undefined }),
      );
      expect(missing.success).toBe(false);

      const present = CaliforniaScentsProductSchema.safeParse(
        createValidProduct({
          fulfillmentType,
          affiliateUrl: 'https://www.ebay.co.uk/itm/123456',
        }),
      );
      expect(present.success).toBe(true);
    }
  });

  it('should reject direct_stock or both products marked inStock with stockQty 0', () => {
    const directInvalid = CaliforniaScentsProductSchema.safeParse(
      createValidProduct({ fulfillmentType: 'direct_stock', inStock: true, stockQty: 0 }),
    );
    expect(directInvalid.success).toBe(false);

    const affiliateAllowed = CaliforniaScentsProductSchema.safeParse(
      createValidProduct({
        fulfillmentType: 'affiliate',
        affiliateUrl: 'https://www.ebay.co.uk/itm/123456',
        inStock: true,
        stockQty: 0,
      }),
    );
    expect(affiliateAllowed.success).toBe(true);
  });

  it('should reject non-zero ratingAvg when ratingCount is 0', () => {
    const invalid = CaliforniaScentsProductSchema.safeParse(
      createValidProduct({ ratingAvg: 4.5, ratingCount: 0 }),
    );
    expect(invalid.success).toBe(false);

    const valid = CaliforniaScentsProductSchema.safeParse(
      createValidProduct({ ratingAvg: 4.5, ratingCount: 12 }),
    );
    expect(valid.success).toBe(true);
  });

  it('should validate specs, format, and condition sub-schemas', () => {
    expect(AirFreshenerFormatSchema.safeParse('canister').success).toBe(true);
    expect(AirFreshenerFormatSchema.safeParse('invalid').success).toBe(false);

    expect(ProductConditionSchema.safeParse('open_box').success).toBe(true);
    expect(ProductConditionSchema.safeParse('broken').success).toBe(false);

    expect(
      AirFreshenerSpecsSchema.safeParse({
        type: 'air_freshener',
        format: 'canister',
        scentProfile: ['cherry'],
        longevityDays: 60,
        strengthRating: 6,
      }).success,
    ).toBe(false);
  });
});
