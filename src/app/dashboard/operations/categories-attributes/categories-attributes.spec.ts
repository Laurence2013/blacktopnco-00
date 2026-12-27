import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expectNoA11yViolations } from '../../../testing/axe.helper';
import { CategoriesAttributesComponent } from './categories-attributes';

describe('CategoriesAttributesComponent', () => {
  let fixture: ComponentFixture<CategoriesAttributesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoriesAttributesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CategoriesAttributesComponent);
    await fixture.whenStable();
  });

  it('renders heading and bare-bone placeholder section', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Categories & Attributes');
    expect(compiled.querySelector('.placeholder-card')).toBeTruthy();
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
