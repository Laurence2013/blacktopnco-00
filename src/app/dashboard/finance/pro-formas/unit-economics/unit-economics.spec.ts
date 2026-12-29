import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expectNoA11yViolations } from '../../../../testing/axe.helper';
import { UnitEconomicsComponent } from './unit-economics';

describe('UnitEconomicsComponent', () => {
  let fixture: ComponentFixture<UnitEconomicsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnitEconomicsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UnitEconomicsComponent);
    await fixture.whenStable();
  });

  it('renders heading and bare-bone Unit Economics placeholder', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h2')?.textContent?.trim()).toBe('Unit Economics');
    expect(compiled.querySelector('.placeholder-card')).toBeTruthy();
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement, {
      rules: {
        'page-has-heading-one': { enabled: false },
      },
    });
  });
});
