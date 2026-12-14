import { MAX_EPOCHS } from "../constants.js";
import type { PreparedData } from "../data/model.js";
import { getBiasError } from "../mathUtils/biasError.js";
import { getDerivativeLoss } from "../mathUtils/loss.js";
import { getPredict } from "../mathUtils/predict.js";
import { getUpdatedValue } from "../mathUtils/updateValue.js";
import { getWeightError } from "../mathUtils/weightError.js";
import { generateRandomBias, generateRandomWeight, range } from "../utils.js";

export const startTrain = (trainData?: PreparedData) => {
  if (!trainData) {
    return;
  }

  const { minMaxColumn, transformedData } = trainData;

  if (transformedData.length === 0) {
    return;
  }

  let weights = generateRandomWeight(transformedData[0].inputValues.length);
  let bias = generateRandomBias();

  for (const _ of range(MAX_EPOCHS)) {
    for (const dataItem of transformedData) {
      const { inputValues, target } = dataItem;

      const predict = inputValues.reduce<number>((acc, cur, index) => {
        acc += getPredict(cur, weights[index]);
        return acc;
      }, bias);

      const derivativeLoss = getDerivativeLoss(predict, target);
      const biasError = getBiasError(derivativeLoss);

      weights = inputValues.map((inputValue, index) => {
        const weightError = getWeightError(inputValue, derivativeLoss);
        return getUpdatedValue(weights[index], weightError);
      });

      bias = getUpdatedValue(bias, biasError);
    }
  }

  return { weights, bias, minMaxColumn };
};
