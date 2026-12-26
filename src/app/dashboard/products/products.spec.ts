import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MOCK_CALIFORNIA_SCENTS_PRODUCTS } from '../../data/california-scents.mock';
import { expectNoA11yViolations } from '../../testing/axe.helper';
import { ProductsComponent } from './products';

describe('ProductsComponent', () => {
  let fixture: ComponentFixture<ProductsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductsComponent);
    await fixture.whenStable();
  });

  it('renders heading, Add New Product button, and all products from ProductService', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Products');
    expect(compiled.querySelector('button.add-product-btn')?.textContent?.trim()).toBe(
      'Add New Product',
    );
    expect(compiled.querySelector('[role="dialog"]')).toBeNull();

    const cards = compiled.querySelectorAll('.product-card');
    expect(cards).toHaveLength(MOCK_CALIFORNIA_SCENTS_PRODUCTS.length);

    const renderedNames = Array.from(compiled.querySelectorAll('.product-name')).map((el) =>
      el.textContent?.trim(),
    );
    expect(renderedNames).toEqual(MOCK_CALIFORNIA_SCENTS_PRODUCTS.map((product) => product.name));

    expect(compiled.textContent).toContain('£5.99');
    expect(compiled.textContent).toContain('In stock (24)');
    expect(compiled.textContent).toContain('Out of stock');
  });

  it('opens the modal dialog with ProductFormComponent and closes on Cancel', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const addButton = compiled.querySelector<HTMLButtonElement>('button.add-product-btn');

    addButton?.click();
    await fixture.whenStable();

    const dialog = compiled.querySelector<HTMLElement>('[role="dialog"]');
    expect(dialog).toBeTruthy();
    expect(dialog?.getAttribute('aria-modal')).toBe('true');
    expect(compiled.querySelector('app-product-form')).toBeTruthy();
    expect(document.activeElement).toBe(dialog);

    compiled.querySelector<HTMLButtonElement>('app-product-form button.btn-secondary')?.click();
    await fixture.whenStable();

    expect(compiled.querySelector('[role="dialog"]')).toBeNull();
    expect(document.activeElement).toBe(addButton);
  });

  it('closes the modal on Escape key and on form submit', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const addButton = compiled.querySelector<HTMLButtonElement>('button.add-product-btn');

    addButton?.click();
    await fixture.whenStable();
    expect(compiled.querySelector('[role="dialog"]')).toBeTruthy();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(compiled.querySelector('[role="dialog"]')).toBeNull();

    addButton?.click();
    await fixture.whenStable();
    compiled.querySelector<HTMLButtonElement>('app-product-form button[type="submit"]')?.click();
    await fixture.whenStable();
    expect(compiled.querySelector('[role="dialog"]')).toBeNull();
  });

  it('has no AXE accessibility violations when closed or open', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    await expectNoA11yViolations(compiled);

    compiled.querySelector<HTMLButtonElement>('button.add-product-btn')?.click();
    await fixture.whenStable();

    await expectNoA11yViolations(compiled);
  });
});
