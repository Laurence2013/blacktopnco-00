import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expectNoA11yViolations } from '../../testing/axe.helper';
import { StorefrontSubscriptionsComponent } from './subscriptions';

describe('StorefrontSubscriptionsComponent', () => {
  let fixture: ComponentFixture<StorefrontSubscriptionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StorefrontSubscriptionsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StorefrontSubscriptionsComponent);
    await fixture.whenStable();
  });

  it('renders heading and bare-bone placeholder section', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Subscriptions');
    expect(compiled.querySelector('.placeholder-card')).toBeTruthy();
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
