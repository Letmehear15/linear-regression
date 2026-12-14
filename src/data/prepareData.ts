import { normalizeValue } from "../utils.js";
import type {
  CaliforniaHousingScv,
  Data,
  MinMaxColumn,
  PreparedData,
} from "./model.js";
import { FEATURE_COLUMNS } from "../constants.js";
import { getParsedCsv } from "../file/fileHandlers.js";

export const getPreparedData = (): PreparedData | undefined => {
  const records = getParsedCsv(["data", "california_housing_train.csv"]);

  if (records.length === 0) {
    return;
  }

  const columns = Object.keys(records[0]) as (keyof CaliforniaHousingScv)[];
  const minMaxColumn: MinMaxColumn = {};

  const normalizedColumnsValues = columns.reduce(
    (acc, cur) => {
      const columnsData = records.map((record) => record[cur]);
      const { max, min, normalized } = normalizeValue(columnsData);
      acc[cur] = normalized;
      minMaxColumn[cur] = {
        min,
        max,
      };

      return acc;
    },
    {} as Record<string, number[]>,
  );

  const recordsWithNormalizedValues: CaliforniaHousingScv[] = records.map(
    (_, index) => {
      return columns.reduce((acc, cur) => {
        acc[cur] = normalizedColumnsValues[cur][index];

        return acc;
      }, {} as CaliforniaHousingScv);
    },
  );

  const transformedData: Data[] = recordsWithNormalizedValues.map((record) => {
    const { median_house_value, ...rest } = record;

    return {
      target: record.median_house_value,
      inputValues: FEATURE_COLUMNS.map((column) => rest[column]),
    };
  });

  return { transformedData, minMaxColumn };
};
