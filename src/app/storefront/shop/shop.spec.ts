import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { expectNoA11yViolations } from '../../testing/axe.helper';
import { NewsletterService } from '../services/newsletter/newsletter.service';
import { ShopComponent } from './shop';

describe('ShopComponent', () => {
  let fixture: ComponentFixture<ShopComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShopComponent],
      providers: [
        provideRouter([]),
        { provide: NewsletterService, useValue: { subscribe: () => of(undefined) } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ShopComponent);
    await fixture.whenStable();
  });

  it('renders Shop heading, newsletter signup, and social links via shared landing page', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Shop');
    expect(compiled.querySelector('app-storefront-landing-page')).toBeTruthy();
    expect(compiled.querySelector('form.newsletter-form')).toBeTruthy();
    expect(compiled.querySelector('.social-list')).toBeTruthy();
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
