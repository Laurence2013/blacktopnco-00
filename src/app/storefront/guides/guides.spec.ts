import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expectNoA11yViolations } from '../../testing/axe.helper';
import { GuidesComponent } from './guides';

describe('GuidesComponent', () => {
  let fixture: ComponentFixture<GuidesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuidesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GuidesComponent);
    await fixture.whenStable();
  });

  it('renders heading and bare-bone placeholder section', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Guides');
    expect(compiled.querySelector('.placeholder-card')).toBeTruthy();
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
