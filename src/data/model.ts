export interface Data {
  target: number;
  inputValues: number[];
}

export interface CaliforniaHousingScv {
  longitude: number;
  latitude: number;
  housing_median_age: number;
  total_rooms: number;
  total_bedrooms: number;
  population: number;
  households: number;
  median_income: number;
  median_house_value: number;
}

export type FeatureColumn = Exclude<
  keyof CaliforniaHousingScv,
  "median_house_value"
>;

export interface PreparedData {
  transformedData: Data[];
  minMaxColumn: MinMaxColumn;
}

export type MinMaxColumn = Record<string, Record<string, number>>;
