import { getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

// Always point at the local Firebase Emulators (never production)
process.env['FIRESTORE_EMULATOR_HOST'] ||= '127.0.0.1:8080';
process.env['FIREBASE_AUTH_EMULATOR_HOST'] ||= '127.0.0.1:9099';

const projectId = process.env['FIREBASE_PROJECT_ID'] || process.env['GCLOUD_PROJECT'];
if (!projectId) {
  throw new Error(
    'Missing FIREBASE_PROJECT_ID (or GCLOUD_PROJECT). Copy .env.example to .env and set FIREBASE_PROJECT_ID.',
  );
}

export const PROJECT_ID = projectId;

if (getApps().length === 0) {
  initializeApp({ projectId: PROJECT_ID });
}

export const db = getFirestore();

export interface SeedDocument {
  id: string;
}

export async function seedCollections(
  collections: Record<string, readonly SeedDocument[]>,
): Promise<void> {
  const batch = db.batch();
  const summary: string[] = [];

  for (const [collectionName, docs] of Object.entries(collections)) {
    for (const { id, ...data } of docs) {
      batch.set(db.collection(collectionName).doc(id), data);
    }
    summary.push(`${docs.length} docs into ${collectionName}`);
  }

  await batch.commit();
  console.log(`Seeded ${summary.join(', ')} (project: ${PROJECT_ID}).`);
}

export function runSeed(collections: Record<string, readonly SeedDocument[]>): void {
  seedCollections(collections).catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  });
}
