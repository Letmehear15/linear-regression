import { describe, expect, it } from "vitest";
import { getDerivativeLoss, getLoss } from "../mathUtils/loss.js";
import { getPredict } from "../mathUtils/predict.js";
import { getWeightError } from "../mathUtils/weightError.js";
import { getUpdatedValue } from "../mathUtils/updateValue.js";

describe("Тестирование всего вместе", () => {
  it("Подбор нового веса со всеми операциями, без смещения", () => {
    const inputValue = 4;
    const weight = 2;
    const target = 10;

    // predict = 8
    const predict = getPredict(inputValue, weight);
    // loss = 4
    const loss = getLoss(predict, target);
    console.log(`Текущая ошибка: ${loss}`);

    // derivateLoss = -4
    const derivateLoss = getDerivativeLoss(predict, target);
    // weightError = -16
    const weightError = getWeightError(inputValue, derivateLoss);
    // newWeight = 2.016
    const newWeight = getUpdatedValue(weight, weightError);

    expect(newWeight).toBe(2.016);
  });

  it("Новый вес больше после обучения", () => {
    const inputValue = 4;
    const weight = 2;
    const target = 10;

    // predict = 8
    const predict = getPredict(inputValue, weight);
    // loss = 4
    const loss = getLoss(predict, target);
    console.log(`Текущая ошибка: ${loss}`);

    // derivateLoss = -4
    const derivateLoss = getDerivativeLoss(predict, target);
    // weightError = -16
    const weightError = getWeightError(inputValue, derivateLoss);
    // newWeight = 2.016
    const newWeight = getUpdatedValue(weight, weightError);

    expect(newWeight).greaterThan(weight);
  });

  it("Ошибка меньше после нового веса", () => {
    const inputValue = 4;
    const weight = 2;
    const target = 10;

    // predict = 8
    const predict = getPredict(inputValue, weight);
    // loss = 4
    const loss = getLoss(predict, target);
    console.log(`Текущая ошибка: ${loss}`);

    // derivateLoss = -4
    const derivateLoss = getDerivativeLoss(predict, target);
    // weightError = -16
    const weightError = getWeightError(inputValue, derivateLoss);
    // newWeight = 2.016
    const newWeight = getUpdatedValue(weight, weightError);

    const newPredict = getPredict(inputValue, newWeight);
    const newLoss = getLoss(newPredict, target);

    expect(newLoss).lessThan(loss);
  });
});
