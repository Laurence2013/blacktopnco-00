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
