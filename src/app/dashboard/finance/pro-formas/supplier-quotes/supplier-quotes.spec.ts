import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expectNoA11yViolations } from '../../../../testing/axe.helper';
import { SupplierQuotesComponent } from './supplier-quotes';

describe('SupplierQuotesComponent', () => {
  let fixture: ComponentFixture<SupplierQuotesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupplierQuotesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SupplierQuotesComponent);
    await fixture.whenStable();
  });

  it('renders heading and bare-bone supplier-quotes-00 placeholder', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h2')?.textContent?.trim()).toBe('Supplier Quotes');
    expect(compiled.querySelector('.placeholder-card')?.textContent).toContain(
      'supplier-quotes-00',
    );
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement, {
      rules: {
        'page-has-heading-one': { enabled: false },
      },
    });
  });
});
