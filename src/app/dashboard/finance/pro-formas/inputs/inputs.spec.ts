import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expectNoA11yViolations } from '../../../../testing/axe.helper';
import { InputsComponent } from './inputs';

describe('InputsComponent', () => {
  let fixture: ComponentFixture<InputsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InputsComponent);
    await fixture.whenStable();
  });

  it('renders heading and bare-bone inputs-00 placeholder', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h2')?.textContent?.trim()).toBe('Inputs');
    expect(compiled.querySelector('.placeholder-card')?.textContent).toContain('inputs-00');
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement, {
      rules: {
        'page-has-heading-one': { enabled: false },
      },
    });
  });
});
