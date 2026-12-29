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

interface InputVariable<T extends number | boolean | string = number | boolean | string> {
  label: string;
  baselineValue: T;
  unit: string;
  notes: string;
}

interface InputSectionDoc {
  id: string;
  sectionOrder: number;
  category: string;
  variables: Record<string, InputVariable>;
}

interface ProFormaDoc extends Record<string, unknown> {
  id: string;
}

interface SupplierQuoteDoc {
  id: string;
  supplier: string;
  unitPriceExVatGbp: number;
  unitsOrdered: number;
  carriagePalletFeeGbp: number;
}

const inputs: InputSectionDoc[] = [
  {
    id: 'capital-tax-vat-switch',
    sectionOrder: 1,
    category: '1. CAPITAL, TAX & VAT SWITCH',
    variables: {
      initialCapitalCommitment: {
        label: 'Initial Capital Commitment',
        baselineValue: 1500.0,
        unit: '£',
        notes: 'Starting demo seed capital (logged in DLA)',
      },
      stockAllocationRatio: {
        label: 'Stock Allocation Ratio',
        baselineValue: 0.8,
        unit: '%',
        notes: '80% inventory / 20% liquid working buffer',
      },
      monthlyPaydayDlaInjection: {
        label: 'Monthly Payday DLA Injection',
        baselineValue: 400.0,
        unit: '£/mo',
        notes: 'Test 0, 400, or 800 per month',
      },
      ukStandardVatRate: {
        label: 'UK Standard VAT Rate',
        baselineValue: 0.2,
        unit: '%',
        notes: 'Applied to stock & fees while non-VAT registered',
      },
      ukVatRegistrationThreshold: {
        label: 'UK VAT Registration Threshold',
        baselineValue: 90000.0,
        unit: '£',
        notes: 'Rolling 12-month taxable turnover cliff',
      },
      ukCorporationTaxRate: {
        label: 'UK Corporation Tax Rate',
        baselineValue: 0.19,
        unit: '%',
        notes: 'Small profits rate (under £50,000 net profit)',
      },
      vatRegistered: {
        label: 'VAT Registered Toggle',
        baselineValue: false,
        unit: 'YES/NO',
        notes: 'Switch to YES once rolling 12m turnover > £90k',
      },
    },
  },
  {
    id: 'inbound-landed-cost-fulfillment',
    sectionOrder: 2,
    category: '2. INBOUND LANDED COST & FULFILLMENT',
    variables: {
      supplierBasePriceExVat: {
        label: 'Supplier Base Price (ex-VAT)',
        baselineValue: 1.5,
        unit: '£/tin',
        notes: 'Demo bulk unit price from Acme Wholesale Distributors Ltd (Invoice DEMO-5001)',
      },
      inboundCarriagePalletSurcharge: {
        label: 'Inbound Carriage & Pallet Surcharge',
        baselineValue: 0.0,
        unit: '£/drop',
        notes: 'Invoice DEMO-5001: £0.00 carriage (free delivery threshold met)',
      },
      packagingConsumables: {
        label: 'Packaging Consumables',
        baselineValue: 0.15,
        unit: '£/order',
        notes: 'Thermal shipping label, mailer/box, insert',
      },
      attritionShrinkageBuffer: {
        label: 'Attrition & Shrinkage Buffer',
        baselineValue: 0.02,
        unit: '% rev',
        notes: 'Absorbs damaged units, lost parcels, returns',
      },
      selectedSupplier: {
        label: 'Selected Supplier (Active Quote)',
        baselineValue: 'Acme Wholesale Distributors Ltd',
        unit: 'Name',
        notes: 'Active demo supplier per Invoice DEMO-5001 (100 units @ £1.50 ex-VAT, £0 carriage)',
      },
    },
  },
  {
    id: 'channel-pricing-fees',
    sectionOrder: 3,
    category: '3. CHANNEL PRICING & FEES',
    variables: {
      ebayRetailPriceSingleTin: {
        label: 'eBay Retail Price (Single Tin)',
        baselineValue: 6.99,
        unit: '£',
        notes: 'Hero SKU selling price (demo)',
      },
      ebayFinalValueFeeRate: {
        label: 'eBay Final Value Fee Rate',
        baselineValue: 0.13,
        unit: '%',
        notes: 'Plus 20% VAT on fee when non-VAT registered',
      },
      ebayPerOrderFeeOver10: {
        label: 'eBay Per-Order Fee (>£10)',
        baselineValue: 0.4,
        unit: '£/order',
        notes: '£0 on single tins; £0.40 on multi-packs over £10',
      },
      royalMailLargeLetter: {
        label: 'Royal Mail Large Letter (<=25mm)',
        baselineValue: 1.5,
        unit: '£/order',
        notes: 'Single tin outbound postage benchmark',
      },
      amazonFbaRetailPrice: {
        label: 'Amazon FBA Retail Price',
        baselineValue: 7.99,
        unit: '£',
        notes: 'Prime SKU selling price (demo)',
      },
      amazonReferralFeeRate: {
        label: 'Amazon Referral Fee Rate',
        baselineValue: 0.153,
        unit: '%',
        notes: 'Category referral fee (ex-VAT)',
      },
      amazonFbaPickPackFee: {
        label: 'Amazon FBA Pick & Pack Fee',
        baselineValue: 2.6,
        unit: '£/unit',
        notes: 'Standard FBA fulfillment fee (ex-VAT)',
      },
      amazonPpcTargetAcos: {
        label: 'Amazon PPC Target ACOS',
        baselineValue: 0.2,
        unit: '%',
        notes: 'Optional ad spend on PPC-driven orders',
      },
      webAppDtcAverageOrderValue: {
        label: 'Web App DTC Average Order Value',
        baselineValue: 12.99,
        unit: '£',
        notes: 'example-store.co direct kits and bundles',
      },
      webAppDtcOrderCogsExVat: {
        label: 'Web App DTC Order COGS (ex-VAT)',
        baselineValue: 3.2,
        unit: '£/order',
        notes: 'Multi-item bundle wholesale cost (demo)',
      },
      webAppSmallParcelPostage: {
        label: 'Web App Small Parcel Postage',
        baselineValue: 2.2,
        unit: '£/order',
        notes: 'Tracked parcel rate (>25mm thickness)',
      },
      stripePercentageFee: {
        label: 'Stripe Percentage Fee',
        baselineValue: 0.015,
        unit: '%',
        notes: 'UK standard card processing rate',
      },
      stripeFixedFee: {
        label: 'Stripe Fixed Fee',
        baselineValue: 0.2,
        unit: '£/order',
        notes: 'Per-transaction fixed fee',
      },
    },
  },
  {
    id: 'fixed-opex-velocity',
    sectionOrder: 4,
    category: '4. FIXED OPEX & VELOCITY (DAY-1 ESSENTIALS)',
    variables: {
      monthlyFixedOpEx: {
        label: 'Monthly Fixed OpEx',
        baselineValue: 40.0,
        unit: '£/mo',
        notes: 'Demo workspace email + mail scan/hosting',
      },
      monthlyInventorySellThrough: {
        label: 'Monthly Inventory Sell-Through',
        baselineValue: 0.5,
        unit: '%',
        notes: '6–10 week full pallet cash conversion cycle',
      },
    },
  },
];

const supplierQuotes: SupplierQuoteDoc[] = [
  {
    id: 'quote-01',
    supplier: 'Acme Wholesale Distributors Ltd',
    unitPriceExVatGbp: 1.5,
    unitsOrdered: 250,
    carriagePalletFeeGbp: 0,
  },
  {
    id: 'quote-02',
    supplier: 'Northstar Auto Supplies Ltd',
    unitPriceExVatGbp: 1.4,
    unitsOrdered: 900,
    carriagePalletFeeGbp: 0,
  },
  {
    id: 'quote-03',
    supplier: 'Midlands Detailing Wholesale',
    unitPriceExVatGbp: 1.45,
    unitsOrdered: 500,
    carriagePalletFeeGbp: 25,
  },
  {
    id: 'quote-04',
    supplier: 'Harbour Fragrance Imports Ltd',
    unitPriceExVatGbp: 1.38,
    unitsOrdered: 1000,
    carriagePalletFeeGbp: 35,
  },
];

const unitEconomics: ProFormaDoc[] = [];

async function seed(): Promise<void> {
  const batch = db.batch();

  for (const { id, ...data } of inputs) {
    batch.set(db.collection('inputs-00').doc(id), data);
  }

  for (const { id, ...data } of supplierQuotes) {
    batch.set(db.collection('supplier-quotes-00').doc(id), data);
  }

  for (const { id, ...data } of unitEconomics) {
    batch.set(db.collection('Unit Economics').doc(id), data);
  }

  await batch.commit();

  console.log(
    `Seeded ${inputs.length} docs into inputs-00, ${supplierQuotes.length} docs into supplier-quotes-00, and ${unitEconomics.length} docs into Unit Economics (project: ${PROJECT_ID}).`,
  );
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
