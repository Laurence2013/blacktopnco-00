import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MOCK_CALIFORNIA_SCENTS_PRODUCTS } from '../../../../data/california-scents.mock';
import { expectNoA11yViolations } from '../../../../testing/axe.helper';
import { ProductFormComponent } from './product-form';

describe('ProductFormComponent', () => {
  let fixture: ComponentFixture<ProductFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductFormComponent);
    await fixture.whenStable();
  });

  it('populates fields when editing an existing product and emits POJO on submit', async () => {
    const existing = MOCK_CALIFORNIA_SCENTS_PRODUCTS[0];
    fixture.componentRef.setInput('product', existing);
    await fixture.whenStable();

    const emitted: Record<string, unknown>[] = [];
    fixture.componentInstance.submitted.subscribe((payload) => emitted.push(payload));

    const compiled = fixture.nativeElement as HTMLElement;
    const idInput = compiled.querySelector<HTMLInputElement>('#product-id');
    expect(idInput?.value).toBe(existing.id);
    expect(idInput?.readOnly).toBe(true);

    const submitButton = compiled.querySelector<HTMLButtonElement>('button[type="submit"]');
    expect(submitButton?.textContent?.trim()).toBe('Save Changes');
    submitButton?.click();
    await fixture.whenStable();

    expect(emitted).toHaveLength(1);
    expect(emitted[0]).toEqual(
      expect.objectContaining({
        id: existing.id,
        name: existing.name,
        brand: 'California Scents',
        category: 'air_freshener',
        subCategory: existing.subCategory,
      }),
    );
  });

  it('displays error banner and disables actions while submitting', async () => {
    fixture.componentRef.setInput('errorMessage', 'Price must be positive');
    fixture.componentRef.setInput('submitting', true);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const alert = compiled.querySelector<HTMLElement>('[role="alert"]');
    expect(alert?.textContent).toContain('Price must be positive');

    const submitButton = compiled.querySelector<HTMLButtonElement>('button[type="submit"]');
    expect(submitButton?.disabled).toBe(true);
  });

  it('emits cancelled when Cancel is clicked', async () => {
    let cancelCount = 0;
    fixture.componentInstance.cancelled.subscribe(() => {
      cancelCount += 1;
    });

    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLButtonElement>('button.btn-secondary')?.click();
    await fixture.whenStable();

    expect(cancelCount).toBe(1);
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement, {
      rules: {
        region: { enabled: false },
        'page-has-heading-one': { enabled: false },
      },
    });
  });
});
