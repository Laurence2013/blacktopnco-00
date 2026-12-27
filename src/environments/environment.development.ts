import { AppEnvironment } from './environment.model';

export const environment: AppEnvironment = {
  production: false,
  useEmulators: true,
  firebase: {
    projectId: 'blacktopnco-00-2cb95',
    apiKey: 'demo-blacktopnco-emulator-key',
    authDomain: 'blacktopnco-00-2cb95.firebaseapp.com',
  },
  emulators: {
    authUrl: 'http://127.0.0.1:9099',
    firestoreHost: '127.0.0.1',
    firestorePort: 8080,
  },
};
