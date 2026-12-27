import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { MOCK_CALIFORNIA_SCENTS_PRODUCTS } from '../../../../../data/california-scents.mock';
import { expectNoA11yViolations } from '../../../../../testing/axe.helper';
import { ProductService } from '../../../../services/products/product.service';
import { CaliforniaScentsComponent } from './california-scents';

describe('CaliforniaScentsComponent', () => {
  let fixture: ComponentFixture<CaliforniaScentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CaliforniaScentsComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CaliforniaScentsComponent);
    await fixture.whenStable();
  });

  it('renders heading, back link, and all California Scents product details', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('California Scents');
    expect(compiled.querySelector('a.back-link')?.textContent).toContain('Back to Products');

    const cards = compiled.querySelectorAll('.product-card');
    expect(cards).toHaveLength(MOCK_CALIFORNIA_SCENTS_PRODUCTS.length);

    const renderedNames = Array.from(compiled.querySelectorAll('.product-name')).map((el) =>
      el.textContent?.trim(),
    );
    expect(renderedNames).toEqual(MOCK_CALIFORNIA_SCENTS_PRODUCTS.map((product) => product.name));

    expect(compiled.textContent).toContain('£5.99');
    expect(compiled.textContent).toContain('CAL-CCS007');
    expect(compiled.textContent).toContain('In stock (24)');
    expect(compiled.textContent).toContain('Out of stock');
    expect(compiled.textContent).toContain('60 days');
  });

  it('renders empty state when no California Scents products are returned', async () => {
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      imports: [CaliforniaScentsComponent],
      providers: [
        provideRouter([]),
        {
          provide: ProductService,
          useValue: { getAllCaliforniaScents: () => of([]) },
        },
      ],
    }).compileComponents();

    const emptyFixture = TestBed.createComponent(CaliforniaScentsComponent);
    await emptyFixture.whenStable();

    const compiled = emptyFixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.product-card')).toHaveLength(0);
    expect(compiled.querySelector('.empty-state')?.textContent?.trim()).toBe(
      'No California Scents products found.',
    );
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
