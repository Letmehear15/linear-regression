export const getWeightError = (
  inputValue: number,
  lossDerivative: number,
): number => {
  return inputValue * lossDerivative;
};
