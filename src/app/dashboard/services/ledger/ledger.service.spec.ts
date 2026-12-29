import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { LedgerService } from './ledger.service';

describe('LedgerService', () => {
  let service: LedgerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LedgerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('returns an empty array for getSupplierInvoiceDocs() on server platform (SSR-safe)', async () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    });
    const serverService = TestBed.inject(LedgerService);

    expect(await firstValueFrom(serverService.getSupplierInvoiceDocs())).toEqual([]);
  });
});
