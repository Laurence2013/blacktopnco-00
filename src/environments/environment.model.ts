export interface AppEnvironment {
  readonly production: boolean;
  readonly useEmulators: boolean;
  readonly firebase: {
    readonly projectId: string;
    readonly apiKey: string;
    readonly authDomain: string;
  };
  readonly emulators: {
    readonly authUrl: string;
    readonly firestoreHost: string;
    readonly firestorePort: number;
  };
}
