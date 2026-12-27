import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { expectNoA11yViolations } from '../../testing/axe.helper';
import { OperationsComponent } from './operations';

describe('OperationsComponent', () => {
  let fixture: ComponentFixture<OperationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OperationsComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(OperationsComponent);
    await fixture.whenStable();
  });

  it('renders heading and child nav links for all Operations sections', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Operations');

    const links = Array.from(compiled.querySelectorAll<HTMLAnchorElement>('nav a'));
    expect(links.map((link) => link.textContent?.trim())).toEqual([
      'Suppliers',
      'Orders',
      'Customers',
      'Products',
      'Categories & Attributes',
    ]);
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
