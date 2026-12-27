import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expectNoA11yViolations } from '../../../testing/axe.helper';
import { ProFormasComponent } from './pro-formas';

describe('ProFormasComponent', () => {
  let fixture: ComponentFixture<ProFormasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProFormasComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProFormasComponent);
    await fixture.whenStable();
  });

  it('renders heading, tab placeholders, and the Google Sheets external link', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('Pro formas');
    expect(compiled.textContent).toContain('Inputs');
    expect(compiled.textContent).toContain('Unit Economics');

    const link = compiled.querySelector<HTMLAnchorElement>('a.sheet-link');
    expect(link?.textContent).toContain('Open in Google Sheets');
    expect(link?.getAttribute('href')).toBe(
      'https://docs.google.com/spreadsheets/d/1HqWIrwa-EwRtBch1pUgKWaMsZUiRvVOy9WqSrdtnbhM/edit?gid=0#gid=0',
    );
    expect(link?.getAttribute('target')).toBe('_blank');
    expect(link?.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('has no AXE accessibility violations', async () => {
    await expectNoA11yViolations(fixture.nativeElement as HTMLElement);
  });
});
