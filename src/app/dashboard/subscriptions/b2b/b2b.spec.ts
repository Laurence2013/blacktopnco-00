import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expectNoA11yViolations } from '../../../testing/axe.helper';
import { B2bComponent } from './b2b';

describe('B2bComponent', () => {
  let fixture: ComponentFixture<B2bComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [B2bComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(B2bComponent);
    await fixture.whenStable();
  });

  it('renders heading and bare-bone placeholder section', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('B2B');
    expect(compiled.querySelector('.placeholder-card')).toBeTruthy();
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
