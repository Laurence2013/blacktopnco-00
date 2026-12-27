import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expectNoA11yViolations } from '../../../testing/axe.helper';
import { ModerateQueueComponent } from './moderate-queue';

describe('ModerateQueueComponent', () => {
  let fixture: ComponentFixture<ModerateQueueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModerateQueueComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ModerateQueueComponent);
    await fixture.whenStable();
  });

  it('renders heading and bare-bone placeholder section', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Moderate Queue');
    expect(compiled.querySelector('.placeholder-card')).toBeTruthy();
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
