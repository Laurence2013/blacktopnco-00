import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expectNoA11yViolations } from '../../../testing/axe.helper';
import { ReviewRatingsComponent } from './review-ratings';

describe('ReviewRatingsComponent', () => {
  let fixture: ComponentFixture<ReviewRatingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReviewRatingsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ReviewRatingsComponent);
    await fixture.whenStable();
  });

  it('renders heading and bare-bone placeholder section', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Review & Ratings');
    expect(compiled.querySelector('.placeholder-card')).toBeTruthy();
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
