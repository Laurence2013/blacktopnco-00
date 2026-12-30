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

interface UnitEconomicsMetric<T extends number | string = number | string> {
  label: string;
  value: T;
  unit: string;
  notes: string;
}

interface UnitEconomicsMetricsSectionDoc {
  id: string;
  sectionOrder: number;
  category: string;
  layout: 'metrics';
  metrics: Record<string, UnitEconomicsMetric>;
}

interface WaterfallLineItem {
  label: string;
  unit: '£' | '%';
  ebayPreVat: number;
  ebayPostVat: number;
  amazonFbaPreVat: number;
  amazonFbaPostVat: number;
  webAppDtcPreVat: number;
  webAppDtcPostVat: number;
}

interface UnitEconomicsWaterfallSectionDoc {
  id: string;
  sectionOrder: number;
  category: string;
  layout: 'waterfall';
  rows: Record<string, WaterfallLineItem>;
}

type UnitEconomicsSectionDoc = UnitEconomicsMetricsSectionDoc | UnitEconomicsWaterfallSectionDoc;

const unitEconomics: UnitEconomicsSectionDoc[] = [
  {
    id: 'cycle-1-opening-allocation-landed-cost',
    sectionOrder: 1,
    category: '1. CYCLE #1 OPENING ALLOCATION & LANDED COST',
    layout: 'metrics',
    metrics: {
      activeWinningSupplier: {
        label: 'Active Winning Supplier',
        value: 'Acme Wholesale Distributors Ltd',
        unit: 'Name',
        notes: 'Source from Inputs (selectedSupplier)',
      },
      cycle1UnitsOrdered: {
        label: 'Cycle #1 Units Ordered',
        value: 250,
        unit: 'units',
        notes: 'units ordered per Acme Wholesale Invoice DEMO-5001',
      },
      cycle1StockInvoiceIncVat: {
        label: 'Cycle #1 Stock Invoice (inc. VAT)',
        value: 450.0,
        unit: '£',
        notes: '£ paid to supplier before surcharge',
      },
      amortizedCarriagePalletFeePerUnit: {
        label: 'Amortized Carriage & Pallet Fee / Unit',
        value: 0.0,
        unit: '£/unit',
        notes: '£/unit (£0.00 carriage split across 250 units)',
      },
      trueLandedUnitCostPreVat: {
        label: 'True Landed Unit Cost (Pre-VAT Reg)',
        value: 1.8,
        unit: '£/unit',
        notes: '£/unit inc. 20% VAT + carriage',
      },
      trueLandedUnitCostPostVat: {
        label: 'True Landed Unit Cost (Post-VAT Reg)',
        value: 1.5,
        unit: '£/unit',
        notes: '£/unit ex-VAT + carriage',
      },
      openingLiquidCashBuffer: {
        label: 'Opening Liquid Cash Buffer',
        value: 1050.0,
        unit: '£',
        notes: '£ held back for labels, mailers & payout holds',
      },
    },
  },
  {
    id: 'channel-unit-economics-waterfall',
    sectionOrder: 2,
    category: '2. CHANNEL UNIT ECONOMICS WATERFALL (PRE-VAT VS. POST-VAT REGISTRATION)',
    layout: 'waterfall',
    rows: {
      grossRetailPrice: {
        label: 'Gross Retail Price',
        unit: '£',
        ebayPreVat: 6.99,
        ebayPostVat: 6.99,
        amazonFbaPreVat: 7.99,
        amazonFbaPostVat: 7.99,
        webAppDtcPreVat: 12.99,
        webAppDtcPostVat: 12.99,
      },
      netSalesExOutputVat: {
        label: 'Net Sales (ex-Output VAT)',
        unit: '£',
        ebayPreVat: 6.99,
        ebayPostVat: 5.83,
        amazonFbaPreVat: 7.99,
        amazonFbaPostVat: 6.66,
        webAppDtcPreVat: 12.99,
        webAppDtcPostVat: 10.83,
      },
      productCogs: {
        label: 'Product COGS',
        unit: '£',
        ebayPreVat: 1.8,
        ebayPostVat: 1.5,
        amazonFbaPreVat: 1.8,
        amazonFbaPostVat: 1.5,
        webAppDtcPreVat: 3.84,
        webAppDtcPostVat: 3.2,
      },
      marketplaceStripeFees: {
        label: 'Marketplace / Stripe Fees',
        unit: '£',
        ebayPreVat: 1.09,
        ebayPostVat: 0.91,
        amazonFbaPreVat: 4.59,
        amazonFbaPostVat: 3.82,
        webAppDtcPreVat: 0.39,
        webAppDtcPostVat: 0.39,
      },
      outboundPostage: {
        label: 'Outbound Postage',
        unit: '£',
        ebayPreVat: 1.5,
        ebayPostVat: 1.5,
        amazonFbaPreVat: 0.0,
        amazonFbaPostVat: 0.0,
        webAppDtcPreVat: 2.2,
        webAppDtcPostVat: 2.2,
      },
      grossUnitContribution: {
        label: 'Gross Unit Contribution',
        unit: '£',
        ebayPreVat: 2.6,
        ebayPostVat: 1.92,
        amazonFbaPreVat: 1.6,
        amazonFbaPostVat: 1.34,
        webAppDtcPreVat: 6.56,
        webAppDtcPostVat: 5.04,
      },
      attritionShrinkageBuffer: {
        label: '2% Attrition & Shrinkage Buffer',
        unit: '£',
        ebayPreVat: 0.14,
        ebayPostVat: 0.14,
        amazonFbaPreVat: 0.16,
        amazonFbaPostVat: 0.16,
        webAppDtcPreVat: 0.26,
        webAppDtcPostVat: 0.26,
      },
      packagingConsumablesAmortizedCarriage: {
        label: 'Packaging Consumables & Amortized Carriage',
        unit: '£',
        ebayPreVat: 0.15,
        ebayPostVat: 0.15,
        amazonFbaPreVat: 0.15,
        amazonFbaPostVat: 0.15,
        webAppDtcPreVat: 0.15,
        webAppDtcPostVat: 0.15,
      },
      allInNetUnitProfit: {
        label: 'All-In Net Unit Profit',
        unit: '£',
        ebayPreVat: 2.31,
        ebayPostVat: 1.63,
        amazonFbaPreVat: 1.29,
        amazonFbaPostVat: 1.03,
        webAppDtcPreVat: 6.15,
        webAppDtcPostVat: 4.63,
      },
      allInNetMarginPct: {
        label: 'All-In Net Margin (% of Net Sales)',
        unit: '%',
        ebayPreVat: 0.33,
        ebayPostVat: 0.28,
        amazonFbaPreVat: 0.161,
        amazonFbaPostVat: 0.155,
        webAppDtcPreVat: 0.473,
        webAppDtcPostVat: 0.428,
      },
    },
  },
  {
    id: 'stage-1-monthly-break-even-volume-check',
    sectionOrder: 3,
    category: '3. STAGE 1 MONTHLY BREAK-EVEN VOLUME CHECK',
    layout: 'metrics',
    metrics: {
      monthlyFixedOpExStage1: {
        label: 'Monthly Fixed OpEx (Stage 1)',
        value: 40.0,
        unit: '£/mo',
        notes: '£/mo (demo workspace + mail scan/hosting)',
      },
      breakEvenTinsStandardWaterfall: {
        label: 'Break-Even Tins (Standard Waterfall)',
        value: 16,
        unit: 'tins/month',
        notes: 'tins/month before consumables',
      },
      breakEvenTinsAllIn: {
        label: 'Break-Even Tins (All-In incl. Consumables)',
        value: 18,
        unit: 'tins/month',
        notes: 'tins/month all-in',
      },
      amazonPpcImpactNote: {
        label: 'Amazon PPC Impact Note (if 20% ACOS used)',
        value: 1.92,
        unit: '£/unit',
        notes: '£/unit ad cost on PPC-driven FBA orders (Pre-VAT)',
      },
    },
  },
];

async function seed(): Promise<void> {
  const batch = db.batch();

  for (const { id, ...data } of unitEconomics) {
    batch.set(db.collection('unit-economics-00').doc(id), data);
  }

  await batch.commit();

  console.log(
    `Seeded ${unitEconomics.length} docs into unit-economics-00 (project: ${PROJECT_ID}).`,
  );
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
