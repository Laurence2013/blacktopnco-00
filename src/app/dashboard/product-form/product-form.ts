import { Component, computed, input, linkedSignal, output } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import {
  AirFreshenerFormat,
  CaliforniaScentsProduct,
} from '../../interfaces/california-scents.interface';
import {
  FulfillmentType,
  ProductCondition,
  ProductStatus,
} from '../../interfaces/product.interface';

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

function createInitialModel(product: CaliforniaScentsProduct | null): ProductFormModel {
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

function optionalText(value: string): string | undefined {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

@Component({
  selector: 'app-product-form',
  imports: [FormField],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductFormComponent {
  readonly product = input<CaliforniaScentsProduct | null>(null);
  readonly submitting = input(false);
  readonly errorMessage = input<string | null>(null);

  readonly submitted = output<Record<string, unknown>>();
  readonly cancelled = output<void>();

  protected readonly formats = AIR_FRESHENER_FORMATS;
  protected readonly conditions = PRODUCT_CONDITIONS;
  protected readonly unitSizeLabels = UNIT_SIZE_LABELS;
  protected readonly fulfillmentTypes = FULFILLMENT_TYPES;
  protected readonly statuses = PRODUCT_STATUSES;
  protected readonly strengthRatings = STRENGTH_RATINGS;

  protected readonly isEditMode = computed(() => this.product() !== null);
  protected readonly submitLabel = computed(() => {
    if (this.submitting()) {
      return this.isEditMode() ? 'Saving...' : 'Creating...';
    }
    return this.isEditMode() ? 'Save Changes' : 'Create Product';
  });

  protected readonly formModel = linkedSignal<ProductFormModel>(() =>
    createInitialModel(this.product()),
  );
  protected readonly productForm = form(this.formModel);

  protected onSubmit(event: Event): void {
    event.preventDefault();

    const value = this.formModel();
    const existing = this.product();

    const scentProfile = value.scentProfileText
      .split(',')
      .map((entry) => entry.trim())
      .filter((entry) => entry.length > 0);

    const payload: Record<string, unknown> = {
      id: existing ? existing.id : value.id,
      slug: value.slug,
      sku: optionalText(value.sku),
      gtin: optionalText(value.gtin),
      mpn: optionalText(value.mpn),
      condition: value.condition,
      name: value.name,
      brand: 'California Scents',
      countryOfOrigin: optionalText(value.countryOfOrigin),
      category: 'air_freshener',
      subCategory: value.subCategory,
      priceGbp: Number(value.priceGbp),
      unitSizeValue: Number(value.unitSizeValue),
      unitSizeLabel: value.unitSizeLabel,
      fulfillmentType: value.fulfillmentType,
      inStock: value.inStock,
      stockQty: Number(value.stockQty),
      stripePriceId: optionalText(value.stripePriceId),
      affiliateUrl: optionalText(value.affiliateUrl),
      specs: {
        type: 'air_freshener',
        format: value.specsFormat,
        scentProfile,
        longevityDays: Number(value.longevityDays),
        strengthRating: Number(value.strengthRating),
        spillProof: value.spillProof,
      },
      ratingAvg: existing?.ratingAvg ?? 0,
      ratingCount: existing?.ratingCount ?? 0,
      summary: value.summary,
      imageUrl: value.imageUrl,
      updatedAt: new Date().toISOString(),
      status: value.status,
    };

    this.submitted.emit(payload);
  }

  protected onCancel(): void {
    this.cancelled.emit();
  }
}
