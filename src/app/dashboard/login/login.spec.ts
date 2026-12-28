import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { expectNoA11yViolations } from '../../testing/axe.helper';
import { AdminAuthService } from '../services/auth/admin-auth.service';
import { AdminLoginComponent } from './login';

describe('AdminLoginComponent', () => {
  let fixture: ComponentFixture<AdminLoginComponent>;
  let signInMock: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    signInMock = vi.fn().mockReturnValue(of(true));

    await TestBed.configureTestingModule({
      imports: [AdminLoginComponent],
      providers: [
        provideRouter([]),
        {
          provide: AdminAuthService,
          useValue: { signIn: signInMock },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminLoginComponent);
    await fixture.whenStable();
  });

  it('renders Admin Sign In form with email, password, and submit button', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Admin Sign In');
    expect(compiled.querySelector('input#admin-email')).toBeTruthy();
    expect(compiled.querySelector('input#admin-password')).toBeTruthy();
    expect(compiled.querySelector('button[type="submit"]')?.textContent?.trim()).toBe('Sign In');
  });

  it('shows validation error when submitted empty without calling signIn', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const formEl = compiled.querySelector<HTMLFormElement>('form');

    formEl?.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    expect(signInMock).not.toHaveBeenCalled();
    expect(compiled.querySelector('[role="alert"]')?.textContent).toContain(
      'Please enter a valid email and password.',
    );
  });

  it('submits valid credentials and navigates to /dashboard/overview', async () => {
    const router = TestBed.inject(Router);
    const navSpy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    const compiled = fixture.nativeElement as HTMLElement;

    const emailInput = compiled.querySelector<HTMLInputElement>('input#admin-email');
    const passwordInput = compiled.querySelector<HTMLInputElement>('input#admin-password');
    if (emailInput && passwordInput) {
      emailInput.value = 'admin@example.com';
      emailInput.dispatchEvent(new Event('input'));
      passwordInput.value = 'dev-admin-123456';
      passwordInput.dispatchEvent(new Event('input'));
    }
    await fixture.whenStable();

    compiled.querySelector<HTMLFormElement>('form')?.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    expect(signInMock).toHaveBeenCalledWith('admin@example.com', 'dev-admin-123456');
    expect(navSpy).toHaveBeenCalledWith('/dashboard/overview');
  });

  it('displays error message when signIn fails', async () => {
    signInMock.mockReturnValue(throwError(() => new Error('This account does not have admin access.')));
    const compiled = fixture.nativeElement as HTMLElement;

    const emailInput = compiled.querySelector<HTMLInputElement>('input#admin-email');
    const passwordInput = compiled.querySelector<HTMLInputElement>('input#admin-password');
    if (emailInput && passwordInput) {
      emailInput.value = 'user@example.com';
      emailInput.dispatchEvent(new Event('input'));
      passwordInput.value = 'password123';
      passwordInput.dispatchEvent(new Event('input'));
    }
    await fixture.whenStable();

    compiled.querySelector<HTMLFormElement>('form')?.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    expect(compiled.querySelector('[role="alert"]')?.textContent?.trim()).toBe(
      'This account does not have admin access.',
    );
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
