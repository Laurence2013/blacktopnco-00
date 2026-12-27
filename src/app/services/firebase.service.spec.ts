import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { FirebaseService } from './firebase.service';

describe('FirebaseService', () => {
  it('initializes Firebase app, Auth, and Firestore instances in browser', () => {
    TestBed.configureTestingModule({});
    const service = TestBed.inject(FirebaseService);

    expect(service).toBeTruthy();
    expect(service.app.options.projectId).toBe('blacktopnco-00-2cb95');
    expect(service.auth).toBeTruthy();
    expect(service.firestore).toBeTruthy();
    expect(service.authUser$).toBeTruthy();
  });

  it('skips browser Auth listener on server platform for SSR safety', async () => {
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    });
    const service = TestBed.inject(FirebaseService);

    expect(service.auth).toBeNull();
    expect(service.firestore).toBeTruthy();
    expect(await firstValueFrom(service.authUser$)).toBeNull();
  });
});
