import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { BookkeepingService } from './bookkeeping.service';

describe('BookkeepingService', () => {
  let service: BookkeepingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BookkeepingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('returns an empty array for getSupplierInvoiceDocs() on server platform (SSR-safe)', async () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    });
    const serverService = TestBed.inject(BookkeepingService);

    expect(await firstValueFrom(serverService.getSupplierInvoiceDocs())).toEqual([]);
  });
});
