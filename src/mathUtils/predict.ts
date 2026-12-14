export const getPredict = (
  inputValue: number,
  weight: number,
  bias: number = 0,
): number => {
  return inputValue * weight + bias;
};
