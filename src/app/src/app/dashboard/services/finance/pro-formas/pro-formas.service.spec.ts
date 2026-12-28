import { TestBed } from '@angular/core/testing';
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
});
