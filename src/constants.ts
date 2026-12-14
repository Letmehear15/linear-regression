import type { FeatureColumn } from "./data/model.js";

export const LEARNING_RATE = 0.001;
export const MAX_EPOCHS = 500;
export const FEATURE_COLUMNS = [
  "longitude",
  "latitude",
  "housing_median_age",
  "total_rooms",
  "total_bedrooms",
  "population",
  "households",
  "median_income",
] as const satisfies readonly FeatureColumn[];
