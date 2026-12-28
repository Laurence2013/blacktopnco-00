import { initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

// Always point at the local Firestore emulator (never production)
process.env['FIRESTORE_EMULATOR_HOST'] ||= '127.0.0.1:8080';

const PROJECT_ID = process.env['FIREBASE_PROJECT_ID'] || process.env['GCLOUD_PROJECT'];
if (!PROJECT_ID) {
  throw new Error(
    'Missing FIREBASE_PROJECT_ID (or GCLOUD_PROJECT). Copy .env.example to .env and set FIREBASE_PROJECT_ID.',
  );
}

initializeApp({ projectId: PROJECT_ID });
const db = getFirestore();

const masterCashbookEntries = [
  {
    id: 'cb-001',
    date: '2026-11-01',
    counterparty: 'Example Shareholder',
    description: 'Initial Share Capital (1 Ordinary Share @ £1.00)',
    category: 'Share Capital',
    paymentSource: 'Demo Bank Business',
    netGbp: 1.0,
    vatGbp: 0,
    grossGbp: 1.0,
    runningDemoBankBalanceGbp: 1.0,
    runningDlaBalanceGbp: 0,
    receiptLink: null,
  },
  {
    id: 'cb-002',
    date: '2026-11-02',
    counterparty: 'Company Registry Demo',
    description: 'Company Incorporation Fee',
    category: 'Statutory & Formation',
    paymentSource: 'Personal (DLA)',
    netGbp: 50.0,
    vatGbp: 0,
    grossGbp: 50.0,
    runningDemoBankBalanceGbp: 1.0,
    runningDlaBalanceGbp: 50.0,
    receiptLink: 'https://example.com/receipts/cb-002.pdf',
  },
  {
    id: 'cb-003',
    date: '2026-11-05',
    counterparty: 'Director (Demo)',
    description: "Working Capital Injection (Director's Loan)",
    category: "Director's Loan In",
    paymentSource: 'Demo Bank Business',
    netGbp: 1000.0,
    vatGbp: 0,
    grossGbp: 1000.0,
    runningDemoBankBalanceGbp: 1001.0,
    runningDlaBalanceGbp: 1050.0,
    receiptLink: null,
  },
  {
    id: 'cb-004',
    date: '2026-11-08',
    counterparty: 'Demo Office Services Ltd',
    description: 'Registered Office Package (Order DEMO-1001)',
    category: 'Admin & Software',
    paymentSource: 'Personal (DLA)',
    netGbp: 100.0,
    vatGbp: 20.0,
    grossGbp: 120.0,
    runningDemoBankBalanceGbp: 1001.0,
    runningDlaBalanceGbp: 1170.0,
    receiptLink: 'https://example.com/receipts/cb-004.pdf',
  },
  {
    id: 'cb-005',
    date: '2026-11-10',
    counterparty: 'Example Domains Inc',
    description: 'Domain Name Registration (example-store.co)',
    category: 'Admin & Software',
    paymentSource: 'Personal (DLA)',
    netGbp: 20.0,
    vatGbp: 4.0,
    grossGbp: 24.0,
    runningDemoBankBalanceGbp: 1001.0,
    runningDlaBalanceGbp: 1194.0,
    receiptLink: 'https://example.com/receipts/cb-005.pdf',
  },
  {
    id: 'cb-006',
    date: '2026-11-12',
    counterparty: 'Example Cloud Suite',
    description: 'Workspace Email Subscription',
    category: 'Admin & Software',
    paymentSource: 'Personal (DLA)',
    netGbp: 10.0,
    vatGbp: 0,
    grossGbp: 10.0,
    runningDemoBankBalanceGbp: 1001.0,
    runningDlaBalanceGbp: 1204.0,
    receiptLink: 'https://example.com/receipts/cb-006.pdf',
  },
  {
    id: 'cb-007',
    date: '2026-11-20',
    counterparty: 'Acme Wholesale Distributors Ltd',
    description: 'Wholesale Stock Order – Invoice DEMO-5001 (100 units: Demo Air Fresheners)',
    category: 'Stock / COGS',
    paymentSource: 'Demo Bank Business',
    netGbp: 250.0,
    vatGbp: 50.0,
    grossGbp: 300.0,
    runningDemoBankBalanceGbp: 701.0,
    runningDlaBalanceGbp: 1204.0,
    receiptLink: 'https://example.com/receipts/cb-007.pdf',
  },
  {
    id: 'cb-008',
    date: '2026-11-30',
    counterparty: 'Demo Cloud Hosting',
    description: 'Cloud Hosting – Nov 2026 (Inv. DEMO-9001)',
    category: 'Admin & Software',
    paymentSource: 'Personal (DLA)',
    netGbp: 5.0,
    vatGbp: 1.0,
    grossGbp: 6.0,
    runningDemoBankBalanceGbp: 701.0,
    runningDlaBalanceGbp: 1210.0,
    receiptLink: 'https://example.com/receipts/cb-008.pdf',
  },
];

const supplierInvoices = [
  {
    id: 'inv-demo-5001',
    invoiceDate: '2026-11-19',
    invoiceNumber: 'DEMO-5001',
    supplier: 'Acme Wholesale Distributors Ltd',
    supplierTier: 'Tier 1 (Master Distributor)',
    netGoodsGbp: 250.0,
    carriageFreightGbp: 0,
    vatGbp: 50.0,
    grossPaidGbp: 300.0,
    paymentMethod: 'Demo Bank Business',
    orderAndDeliveryStatus: 'Pro-Forma Paid',
    goodsInVariance: 'Pending Delivery',
    invoicePdfLink: 'https://example.com/invoices/demo-5001.pdf',
  },
];

async function seed(): Promise<void> {
  const batch = db.batch();

  for (const { id, ...data } of masterCashbookEntries) {
    batch.set(db.collection('master-cashbook-00').doc(id), data);
  }

  for (const { id, ...data } of supplierInvoices) {
    batch.set(db.collection('supplier-invoices-00').doc(id), data);
  }

  await batch.commit();

  console.log(
    `Seeded ${masterCashbookEntries.length} docs into master-cashbook-00 and ${supplierInvoices.length} doc into supplier-invoices-00 (project: ${PROJECT_ID}).`,
  );
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
