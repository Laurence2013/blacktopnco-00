import {
  AirFreshenerFormat,
  CaliforniaScentsProduct,
} from '../../../../interfaces/california-scents.interface';
import {
  FulfillmentType,
  ProductCondition,
  ProductStatus,
} from '../../../../interfaces/product.interface';

export interface ProductFormModel {
  id: string;
  slug: string;
  sku: string;
  gtin: string;
  mpn: string;
  condition: ProductCondition;
  name: string;
  countryOfOrigin: string;
  subCategory: AirFreshenerFormat;
  priceGbp: number;
  unitSizeValue: number;
  unitSizeLabel: 'g' | 'ml' | 'unit';
  fulfillmentType: FulfillmentType;
  inStock: boolean;
  stockQty: number;
  stripePriceId: string;
  affiliateUrl: string;
  specsFormat: AirFreshenerFormat;
  scentProfileText: string;
  longevityDays: number;
  strengthRating: string;
  spillProof: boolean;
  summary: string;
  imageUrl: string;
  status: ProductStatus;
}

export const AIR_FRESHENER_FORMATS: readonly AirFreshenerFormat[] = [
  'canister',
  'vent_stick',
  'hanging',
  'spray',
  'diffuser',
  'pouch',
  'plug_in',
];

export const PRODUCT_CONDITIONS: readonly ProductCondition[] = [
  'new',
  'open_box',
  'used',
  'refurbished',
];

export const UNIT_SIZE_LABELS: readonly ('g' | 'ml' | 'unit')[] = ['g', 'ml', 'unit'];

export const FULFILLMENT_TYPES: readonly FulfillmentType[] = ['direct_stock', 'affiliate', 'both'];

export const PRODUCT_STATUSES: readonly ProductStatus[] = ['draft', 'published'];

export const STRENGTH_RATINGS: readonly string[] = ['1', '2', '3', '4', '5'];

export function createInitialModel(product: CaliforniaScentsProduct | null): ProductFormModel {
  if (!product) {
    return {
      id: '',
      slug: '',
      sku: '',
      gtin: '',
      mpn: '',
      condition: 'new',
      name: '',
      countryOfOrigin: 'US',
      subCategory: 'canister',
      priceGbp: 4.99,
      unitSizeValue: 42,
      unitSizeLabel: 'g',
      fulfillmentType: 'direct_stock',
      inStock: true,
      stockQty: 1,
      stripePriceId: '',
      affiliateUrl: '',
      specsFormat: 'canister',
      scentProfileText: '',
      longevityDays: 60,
      strengthRating: '3',
      spillProof: true,
      summary: '',
      imageUrl: 'https://placehold.co/600x600?text=California+Scents',
      status: 'draft',
    };
  }

  return {
    id: product.id,
    slug: product.slug,
    sku: product.sku ?? '',
    gtin: product.gtin ?? '',
    mpn: product.mpn ?? '',
    condition: product.condition,
    name: product.name,
    countryOfOrigin: product.countryOfOrigin ?? '',
    subCategory: product.subCategory,
    priceGbp: product.priceGbp,
    unitSizeValue: product.unitSizeValue,
    unitSizeLabel: product.unitSizeLabel,
    fulfillmentType: product.fulfillmentType,
    inStock: product.inStock,
    stockQty: product.stockQty,
    stripePriceId: product.stripePriceId ?? '',
    affiliateUrl: product.affiliateUrl ?? '',
    specsFormat: product.specs.format,
    scentProfileText: product.specs.scentProfile.join(', '),
    longevityDays: product.specs.longevityDays,
    strengthRating: String(product.specs.strengthRating),
    spillProof: product.specs.spillProof ?? false,
    summary: product.summary,
    imageUrl: product.imageUrl,
    status: product.status,
  };
}

export function optionalText(value: string): string | undefined {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}
