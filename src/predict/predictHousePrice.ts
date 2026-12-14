import type { Model } from "./model.js";
import {
  denormalizeValue,
  formatNumberWithSpaces,
  normalizeWithBounds,
} from "../utils.js";
import type { CaliforniaHousingScv } from "../data/model.js";
import { getPredict } from "../mathUtils/predict.js";

import { FEATURE_COLUMNS } from "../constants.js";
import { getFileSync, getParsedCsv } from "../file/fileHandlers.js";

export const predictHousePrice = () => {
  const testData = getParsedCsv(["data", "california_housing_test.csv"], 50);

  const model = getFileSync([".", "model.json"]);

  if (!model) {
    return;
  }

  if (testData.length === 0) {
    return;
  }

  const { bias, minMaxColumn, weights } = JSON.parse(model) as Model;

  const weightMap = FEATURE_COLUMNS.reduce(
    (acc, cur, index) => {
      acc[cur] = weights[index];
      return acc;
    },
    {} as Record<string, number>,
  );

  const normalizedData = testData.map((data) => {
    return FEATURE_COLUMNS.reduce((acc, cur) => {
      const { min, max } = minMaxColumn[cur];
      acc[cur] = normalizeWithBounds(data[cur], min, max);
      return acc;
    }, {} as CaliforniaHousingScv);
  });

  const predict = normalizedData.map((data) => {
    return FEATURE_COLUMNS.reduce((acc, cur) => {
      acc += getPredict(data[cur], weightMap[cur]);
      return acc;
    }, bias);
  });

  const {
    median_house_value: { min, max },
  } = minMaxColumn;

  const denormalizedPredict = predict.map((predictItem, index) => {
    const denormalizedPredict = denormalizeValue(predictItem, min, max);
    const target = testData[index].median_house_value;

    return {
      target: formatNumberWithSpaces(target),
      predict: formatNumberWithSpaces(Math.ceil(denormalizedPredict)),
      errorPercent: `${Number((Math.abs(denormalizedPredict - target) / target) * 100).toFixed(2)}%`,
    };
  });

  const averageErrorPercent =
    predict.reduce((total, predictItem, index) => {
      const denormalizedValue = denormalizeValue(predictItem, min, max);
      const target = testData[index].median_house_value;

      return total + (Math.abs(denormalizedValue - target) / target) * 100;
    }, 0) / predict.length;

  console.log({
    "Результаты модели": denormalizedPredict,
    "Cредняя oшибка": `${averageErrorPercent.toFixed(2)}%`,
  });
};
