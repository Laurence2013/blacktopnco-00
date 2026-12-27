import { z } from 'zod';
import { CaliforniaScentsProduct } from '../dashboard/interfaces/california-scents.interface';

const SlugSchema = z
  .string()
  .min(3)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Must be a valid URL-safe slug');

export const AirFreshenerFormatSchema = z.enum([
  'canister',
  'vent_stick',
  'hanging',
  'spray',
  'diffuser',
  'pouch',
  'plug_in',
]);

export const ProductConditionSchema = z.enum(['new', 'open_box', 'used', 'refurbished']);

export const AirFreshenerSpecsSchema = z.object({
  type: z.literal('air_freshener'),
  format: AirFreshenerFormatSchema,
  scentProfile: z.array(z.string().trim().min(1)).min(1),
  longevityDays: z.int().positive(),
  strengthRating: z.literal([1, 2, 3, 4, 5]),
  spillProof: z.boolean().optional(),
});

export const CaliforniaScentsProductSchema = z
  .object({
    // Identification & Marketplace
    id: SlugSchema,
    slug: SlugSchema,
    sku: z.string().trim().min(1).optional(),
    gtin: z
      .string()
      .regex(/^(?:\d{8}|\d{12,14})$/, 'Must be a valid 8, 12, 13, or 14-digit GTIN')
      .optional(),
    mpn: z.string().trim().min(1).optional(),
    condition: ProductConditionSchema.default('new'),
    name: z.string().trim().min(2),
    brand: z.literal('California Scents'),
    countryOfOrigin: z
      .string()
      .regex(/^[A-Z]{2}$/, 'Must be an uppercase ISO 3166-1 alpha-2 code (e.g. US, GB)')
      .optional(),
    category: z.literal('air_freshener'),
    subCategory: AirFreshenerFormatSchema,

    // Commercial & Fulfillment
    priceGbp: z.number().positive(),
    unitSizeValue: z.number().positive(),
    unitSizeLabel: z.enum(['g', 'ml', 'unit']),
    fulfillmentType: z.enum(['direct_stock', 'affiliate', 'both']),
    inStock: z.boolean(),
    stockQty: z.int().min(0),
    stripePriceId: z.string().trim().min(1).optional(),
    affiliateUrl: z.httpUrl().optional(),

    // Specs & Aggregated Ratings
    specs: AirFreshenerSpecsSchema,
    ratingAvg: z.number().min(0).max(5).default(0),
    ratingCount: z.int().min(0).default(0),

    // Meta & Lifecycle
    summary: z.string().trim().min(10),
    imageUrl: z.httpUrl(),
    updatedAt: z.iso.datetime({ offset: true }),
    status: z.enum(['draft', 'published']).default('draft'),
  })
  .superRefine((product, ctx) => {
    if (product.subCategory !== product.specs.format) {
      ctx.addIssue({
        code: 'custom',
        message: 'subCategory must match specs.format',
        path: ['subCategory'],
      });
    }

    if (
      (product.fulfillmentType === 'affiliate' || product.fulfillmentType === 'both') &&
      !product.affiliateUrl
    ) {
      ctx.addIssue({
        code: 'custom',
        message: 'affiliateUrl is required when fulfillmentType includes affiliate',
        path: ['affiliateUrl'],
      });
    }

    if (product.fulfillmentType !== 'affiliate' && product.inStock && product.stockQty === 0) {
      ctx.addIssue({
        code: 'custom',
        message: 'stockQty must be greater than 0 when inStock is true',
        path: ['stockQty'],
      });
    }

    if (product.ratingCount === 0 && product.ratingAvg !== 0) {
      ctx.addIssue({
        code: 'custom',
        message: 'ratingAvg must be 0 when ratingCount is 0',
        path: ['ratingAvg'],
      });
    }
  }) satisfies z.ZodType<CaliforniaScentsProduct, unknown>;
