import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { vi } from 'vitest';
import { MOCK_CALIFORNIA_SCENTS_PRODUCTS } from '../data/california-scents.mock';
import { CaliforniaScentsProduct } from '../interfaces/california-scents.interface';
import { ProductDataService } from '../services/product-data.service';
import { expectNoA11yViolations } from '../testing/axe.helper';
import { DashboardComponent } from './dashboard';

function getControlByLabel<T extends HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
  root: HTMLElement,
  labelText: string,
): T {
  const labels = Array.from(root.querySelectorAll('label'));
  const label = labels.find((el) => el.textContent?.trim() === labelText);
  if (!label) {
    throw new Error(`Label not found: "${labelText}"`);
  }
  const forId = label.getAttribute('for');
  const control = forId
    ? root.querySelector<T>(`#${forId}`)
    : label.querySelector<T>('input, select, textarea');
  if (!control) {
    throw new Error(`Control not found for label: "${labelText}"`);
  }
  return control;
}

function setFieldValue(root: HTMLElement, labelText: string, value: string): void {
  const control = getControlByLabel<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
    root,
    labelText,
  );
  control.value = value;
  control.dispatchEvent(new Event('input', { bubbles: true }));
  if (control.tagName === 'SELECT') {
    control.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

describe('DashboardComponent', () => {
  let fixture: ComponentFixture<DashboardComponent>;
  let service: ProductDataService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
    }).compileComponents();

    service = TestBed.inject(ProductDataService);
    fixture = TestBed.createComponent(DashboardComponent);
    await fixture.whenStable();
  });

  it('Initial Load: renders seeded mock products with name, subCategory, priceGbp, stockQty, and status', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const rows = compiled.querySelectorAll('tbody tr');

    expect(rows.length).toBe(MOCK_CALIFORNIA_SCENTS_PRODUCTS.length);

    const firstRowText = rows[0].textContent ?? '';
    expect(firstRowText).toContain('Coronado Cherry');
    expect(firstRowText).toContain('canister');
    expect(firstRowText).toContain('£4.99');
    expect(firstRowText).toContain('24');
    expect(firstRowText).toContain('In stock');
    expect(firstRowText).toContain('published');

    const thirdRowText = rows[2].textContent ?? '';
    expect(thirdRowText).toContain('Laguna Breeze');
    expect(thirdRowText).toContain('hanging');
    expect(thirdRowText).toContain('£2.99');
    expect(thirdRowText).toContain('0');
    expect(thirdRowText).toContain('Out of stock');
    expect(thirdRowText).toContain('draft');
  });

  it('Create Product (Success): opens dialog, submits valid payload, closes dialog, and shows new product', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const addButton = compiled.querySelector<HTMLButtonElement>('button.add-btn');
    expect(addButton?.textContent?.trim()).toBe('Add Product');

    addButton?.click();
    await fixture.whenStable();

    const dialog = compiled.querySelector<HTMLElement>('[role="dialog"]');
    expect(dialog).toBeTruthy();

    setFieldValue(compiled, 'Product Name', 'Golden State Delight');
    setFieldValue(compiled, 'Product ID (Slug)', 'california-scents-golden-state-delight-42g');
    setFieldValue(compiled, 'URL Slug', 'california-scents-golden-state-delight-42g');
    setFieldValue(compiled, 'Status', 'published');
    setFieldValue(compiled, 'Sub-Category', 'canister');
    setFieldValue(compiled, 'Specs Format', 'canister');
    setFieldValue(compiled, 'Price (GBP)', '4.49');
    setFieldValue(compiled, 'Stock Quantity', '15');
    setFieldValue(compiled, 'Scent Profile (comma-separated)', 'sweet, tropical, berry');
    setFieldValue(
      compiled,
      'Summary',
      'Sweet tropical berry fragrance in a spill-proof organic fiber pad canister.',
    );
    await fixture.whenStable();

    const submitButton = compiled.querySelector<HTMLButtonElement>('button[type="submit"]');
    submitButton?.click();
    await fixture.whenStable();

    expect(compiled.querySelector('[role="dialog"]')).toBeNull();

    const rows = compiled.querySelectorAll('tbody tr');
    expect(rows.length).toBe(4);
    const createdRowText = rows[3].textContent ?? '';
    expect(createdRowText).toContain('Golden State Delight');
    expect(createdRowText).toContain('canister');
    expect(createdRowText).toContain('£4.49');
    expect(createdRowText).toContain('15');
    expect(createdRowText).toContain('published');
  });

  it('Update Product (Success): edits an existing product and renders updated values', async () => {
    const updateSpy = vi.spyOn(service, 'update');
    const compiled = fixture.nativeElement as HTMLElement;

    const editButton = compiled.querySelector<HTMLButtonElement>(
      'button[aria-label="Edit Coronado Cherry"]',
    );
    expect(editButton).toBeTruthy();

    editButton?.click();
    await fixture.whenStable();

    expect(compiled.querySelector('#product-dialog-title')?.textContent?.trim()).toBe(
      'Edit Product',
    );

    setFieldValue(compiled, 'Price (GBP)', '5.99');
    setFieldValue(compiled, 'Stock Quantity', '40');
    await fixture.whenStable();

    const submitButton = compiled.querySelector<HTMLButtonElement>('button[type="submit"]');
    submitButton?.click();
    await fixture.whenStable();

    expect(updateSpy).toHaveBeenCalledWith(
      'california-scents-coronado-cherry-42g',
      expect.objectContaining({
        id: 'california-scents-coronado-cherry-42g',
        priceGbp: 5.99,
        stockQty: 40,
      }),
    );

    expect(compiled.querySelector('[role="dialog"]')).toBeNull();
    const firstRowText = compiled.querySelectorAll('tbody tr')[0].textContent ?? '';
    expect(firstRowText).toContain('£5.99');
    expect(firstRowText).toContain('40');
  });

  it('Validation Failure: shows accessible alert, keeps dialog open, and leaves list unchanged on invalid payload', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLButtonElement>('button.add-btn')?.click();
    await fixture.whenStable();

    setFieldValue(compiled, 'Product Name', 'Bad Product');
    setFieldValue(compiled, 'Product ID (Slug)', 'bad-product-slug');
    setFieldValue(compiled, 'URL Slug', 'bad-product-slug');
    setFieldValue(compiled, 'Sub-Category', 'spray');
    setFieldValue(compiled, 'Specs Format', 'canister');
    setFieldValue(compiled, 'Price (GBP)', '-5');
    setFieldValue(compiled, 'Scent Profile (comma-separated)', 'cherry');
    setFieldValue(compiled, 'Summary', 'This payload has a negative price and mismatched format.');
    await fixture.whenStable();

    compiled.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await fixture.whenStable();

    const alert = compiled.querySelector<HTMLElement>('[role="alert"]');
    expect(alert).toBeTruthy();
    expect(alert?.textContent).toContain('Invalid product payload');

    expect(compiled.querySelector('[role="dialog"]')).toBeTruthy();
    expect(compiled.querySelectorAll('tbody tr').length).toBe(3);
  });

  it('Delete Product: calls ProductDataService.delete() and removes item from list', async () => {
    const deleteSpy = vi.spyOn(service, 'delete');
    const compiled = fixture.nativeElement as HTMLElement;

    const deleteButton = compiled.querySelector<HTMLButtonElement>(
      'button[aria-label="Delete Laguna Breeze"]',
    );
    expect(deleteButton).toBeTruthy();

    deleteButton?.click();
    await fixture.whenStable();

    expect(deleteSpy).toHaveBeenCalledWith('california-scents-laguna-breeze-hanging');
    expect(compiled.querySelectorAll('tbody tr').length).toBe(2);
    expect(compiled.textContent).not.toContain('Laguna Breeze');
  });

  it('disables submit button while a save request is in flight', async () => {
    const pending$ = new Subject<CaliforniaScentsProduct>();
    vi.spyOn(service, 'create').mockReturnValue(pending$.asObservable());

    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLButtonElement>('button.add-btn')?.click();
    await fixture.whenStable();

    const submitButton = compiled.querySelector<HTMLButtonElement>('button[type="submit"]');
    submitButton?.click();
    await fixture.whenStable();

    expect(submitButton?.disabled).toBe(true);
    expect(submitButton?.textContent?.trim()).toBe('Creating...');

    pending$.error(new Error('Network error'));
    await fixture.whenStable();

    expect(submitButton?.disabled).toBe(false);
    expect(compiled.querySelector('[role="alert"]')?.textContent).toContain('Network error');
  });

  it('manages keyboard focus when opening and closing the dialog with Escape', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const addButton = compiled.querySelector<HTMLButtonElement>('button.add-btn');
    addButton?.focus();
    addButton?.click();
    await fixture.whenStable();

    const dialogPanel = compiled.querySelector<HTMLElement>('[role="dialog"]');
    expect(document.activeElement).toBe(dialogPanel);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();

    expect(compiled.querySelector('[role="dialog"]')).toBeNull();
    expect(document.activeElement).toBe(addButton);
  });

  it('has no AXE accessibility violations on initial view and with dialog open', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    await expectNoA11yViolations(compiled);

    compiled.querySelector<HTMLButtonElement>('button.add-btn')?.click();
    await fixture.whenStable();

    await expectNoA11yViolations(compiled);
  });
});
