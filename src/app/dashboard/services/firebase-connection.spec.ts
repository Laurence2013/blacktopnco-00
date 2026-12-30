import { TestBed } from '@angular/core/testing';
import { FirebaseConnection } from './firebase-connection';

describe('FirebaseConnection', () => {
  let service: FirebaseConnection;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FirebaseConnection);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
