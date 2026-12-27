// src/app/interfaces/california-scents.interface.ts
import { Product } from './product.interface';

export type AirFreshenerFormat =
  | 'canister'
  | 'vent_stick'
  | 'hanging'
  | 'spray'
  | 'diffuser'
  | 'pouch'
  | 'plug_in';

export interface AirFreshenerSpecs {
  type: 'air_freshener';
  format: AirFreshenerFormat;
  scentProfile: string[];       // e.g. ["fruity", "sweet", "cherry"]
  longevityDays: number;        // e.g. 60
  strengthRating: 1 | 2 | 3 | 4 | 5;
  spillProof?: boolean;         // true for organic fiber pad canisters
}

export interface CaliforniaScentsProduct extends Product {
  brand: 'California Scents';
  category: 'air_freshener';
  subCategory: AirFreshenerFormat;
  unitSizeLabel: 'g' | 'ml' | 'unit';
  specs: AirFreshenerSpecs;
}
