import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expectNoA11yViolations } from '../../../testing/axe.helper';
import { ProMembershipComponent } from './pro-membership';

describe('ProMembershipComponent', () => {
  let fixture: ComponentFixture<ProMembershipComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProMembershipComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProMembershipComponent);
    await fixture.whenStable();
  });

  it('renders heading and bare-bone placeholder section', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Pro Membership');
    expect(compiled.querySelector('.placeholder-card')).toBeTruthy();
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
