// src/app/interfaces/product.interface.ts
export type ProductCondition = 'new' | 'open_box' | 'used' | 'refurbished';
export type ProductCategory = 'air_freshener' | 'chemical' | 'accessory' | 'hardware';
export type FulfillmentType = 'direct_stock' | 'affiliate' | 'both';
export type UnitSizeLabel = 'g' | 'ml' | 'l' | 'gsm' | 'unit';
export type ProductStatus = 'draft' | 'published';

export interface Product {
  id: string;
  slug: string;
  sku?: string;
  gtin?: string;
  mpn?: string;
  condition: ProductCondition;
  name: string;
  brand: string;
  countryOfOrigin?: string; // ISO 3166-1 alpha-2, e.g. 'US', 'GB', 'DE'
  category: ProductCategory;
  subCategory: string;

  // Commercial & Fulfillment
  priceGbp: number;
  unitSizeValue: number;
  unitSizeLabel: UnitSizeLabel;
  fulfillmentType: FulfillmentType;
  inStock: boolean;
  stockQty: number;
  stripePriceId?: string;
  affiliateUrl?: string;

  // Aggregated Ratings
  ratingAvg: number;        // 0.0 to 5.0
  ratingCount: number;

  // Meta & Lifecycle
  summary: string;
  imageUrl: string;
  updatedAt: string;        // ISO timestamp
  status: ProductStatus;
}
