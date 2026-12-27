import { TestBed } from '@angular/core/testing';
import { FirebaseService } from './firebase.service';

describe('FirebaseService', () => {
  it('initializes Firebase app, Auth, and Firestore instances', () => {
    TestBed.configureTestingModule({});
    const service = TestBed.inject(FirebaseService);

    expect(service).toBeTruthy();
    expect(service.app.options.projectId).toBe('blacktopnco-00-2cb95');
    expect(service.auth).toBeTruthy();
    expect(service.firestore).toBeTruthy();
    expect(service.authUser$).toBeTruthy();
  });
});
