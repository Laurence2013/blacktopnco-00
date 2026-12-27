import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expectNoA11yViolations } from '../../../testing/axe.helper';
import { ComparisonMatricesComponent } from './comparison-matrices';

describe('ComparisonMatricesComponent', () => {
  let fixture: ComponentFixture<ComparisonMatricesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComparisonMatricesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ComparisonMatricesComponent);
    await fixture.whenStable();
  });

  it('renders heading and bare-bone placeholder section', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Comparison Matrices');
    expect(compiled.querySelector('.placeholder-card')).toBeTruthy();
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
