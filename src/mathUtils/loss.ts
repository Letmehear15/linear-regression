export const getLoss = (predict: number, target: number): number => {
  return (predict - target) ** 2;
};

export const getDerivativeLoss = (predict: number, target: number): number => {
  return 2 * predict - target * 2;
};
