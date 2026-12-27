import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expectNoA11yViolations } from '../../../testing/axe.helper';
import { ContentGuidesComponent } from './content-guides';

describe('ContentGuidesComponent', () => {
  let fixture: ComponentFixture<ContentGuidesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContentGuidesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ContentGuidesComponent);
    await fixture.whenStable();
  });

  it('renders heading and bare-bone placeholder section', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Content & Guides');
    expect(compiled.querySelector('.placeholder-card')).toBeTruthy();
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
