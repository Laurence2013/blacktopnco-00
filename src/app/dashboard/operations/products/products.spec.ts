import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expectNoA11yViolations } from '../../../testing/axe.helper';
import { OperationsProductsComponent } from './products';

describe('OperationsProductsComponent', () => {
  let fixture: ComponentFixture<OperationsProductsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OperationsProductsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(OperationsProductsComponent);
    await fixture.whenStable();
  });

  it('renders heading and bare-bone placeholder section', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Products');
    expect(compiled.querySelector('.placeholder-card')).toBeTruthy();
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
