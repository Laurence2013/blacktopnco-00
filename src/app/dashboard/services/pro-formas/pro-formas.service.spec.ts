import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { ProFormasService } from './pro-formas.service';

describe('ProFormasService', () => {
  let service: ProFormasService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProFormasService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('returns an empty array for getInputs() on server platform (SSR-safe)', async () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    });
    const serverService = TestBed.inject(ProFormasService);

    expect(await firstValueFrom(serverService.getInputs())).toEqual([]);
  });

  it('returns an empty array for getSupplierQuotes() on server platform (SSR-safe)', async () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    });
    const serverService = TestBed.inject(ProFormasService);

    expect(await firstValueFrom(serverService.getSupplierQuotes())).toEqual([]);
  });

  it('returns an empty array for getUnitEconomics() on server platform (SSR-safe)', async () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    });
    const serverService = TestBed.inject(ProFormasService);

    expect(await firstValueFrom(serverService.getUnitEconomics())).toEqual([]);
  });
});
