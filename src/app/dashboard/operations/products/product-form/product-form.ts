import { Component, computed, input, linkedSignal, output } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { CaliforniaScentsProduct } from '../../../../interfaces/california-scents.interface';
import {
  AIR_FRESHENER_FORMATS,
  createInitialModel,
  FULFILLMENT_TYPES,
  optionalText,
  PRODUCT_CONDITIONS,
  PRODUCT_STATUSES,
  ProductFormModel,
  STRENGTH_RATINGS,
  UNIT_SIZE_LABELS,
} from './product-form.model';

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
