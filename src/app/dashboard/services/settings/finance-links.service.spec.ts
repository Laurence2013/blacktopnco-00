import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { FinanceLinksService } from './finance-links.service';

describe('FinanceLinksService', () => {
  it('should be created', () => {
    TestBed.configureTestingModule({});
    const service = TestBed.inject(FinanceLinksService);
    expect(service).toBeTruthy();
  });

  it('returns null for getFinanceLinks() on server platform (SSR-safe)', async () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    });
    const serverService = TestBed.inject(FinanceLinksService);

    expect(await firstValueFrom(serverService.getFinanceLinks())).toBeNull();
  });
});
