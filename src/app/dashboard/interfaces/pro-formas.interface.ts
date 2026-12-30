export interface InputVariable<T extends number | boolean | string = number | boolean | string> {
  label: string;
  baselineValue: T;
  unit: string;
  notes: string;
}
export interface InputSectionDoc {
  id: string;
  sectionOrder: number;
  category: string;
  variables: Record<string, InputVariable>;
}
export interface SupplierQuoteDoc {
  id: string;
  supplier: string;
  unitPriceExVatGbp: number;
  unitsOrdered: number;
  carriagePalletFeeGbp: number;
}

export interface UnitEconomicsMetric<T extends number | string = number | string> {
  label: string;
  value: T;
  unit: string;
  notes: string;
}
export interface UnitEconomicsMetricsSectionDoc {
  id: string;
  sectionOrder: number;
  category: string;
  layout: 'metrics';
  metrics: Record<string, UnitEconomicsMetric>;
}
export interface WaterfallLineItem {
  label: string;
  unit: '£' | '%';
  ebayPreVat: number;
  ebayPostVat: number;
  amazonFbaPreVat: number;
  amazonFbaPostVat: number;
  webAppDtcPreVat: number;
  webAppDtcPostVat: number;
}
export interface UnitEconomicsWaterfallSectionDoc {
  id: string;
  sectionOrder: number;
  category: string;
  layout: 'waterfall';
  rows: Record<string, WaterfallLineItem>;
}
export type UnitEconomicsSectionDoc =
  | UnitEconomicsMetricsSectionDoc
  | UnitEconomicsWaterfallSectionDoc;
