import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { expectNoA11yViolations } from '../../testing/axe.helper';
import { NewsletterService } from '../services/newsletter/newsletter.service';
import { AccountComponent } from './account';

describe('AccountComponent', () => {
  let fixture: ComponentFixture<AccountComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountComponent],
      providers: [
        provideRouter([]),
        { provide: NewsletterService, useValue: { subscribe: () => of(undefined) } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AccountComponent);
    await fixture.whenStable();
  });

  it('renders Account heading, newsletter signup, and social links via shared landing page', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Account');
    expect(compiled.querySelector('app-storefront-landing-page')).toBeTruthy();
    expect(compiled.querySelector('form.newsletter-form')).toBeTruthy();
    expect(compiled.querySelector('.social-list')).toBeTruthy();
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
