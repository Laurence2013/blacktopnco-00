import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expectNoA11yViolations } from '../../../testing/axe.helper';
import { B2cComponent } from './b2c';

describe('B2cComponent', () => {
  let fixture: ComponentFixture<B2cComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [B2cComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(B2cComponent);
    await fixture.whenStable();
  });

  it('renders heading and bare-bone placeholder section', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('B2C');
    expect(compiled.querySelector('.placeholder-card')).toBeTruthy();
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
