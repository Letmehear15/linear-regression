import { LEARNING_RATE } from "../constants.js";

export const getUpdatedValue = (
  oldValue: number,
  valueError: number,
): number => {
  return oldValue - LEARNING_RATE * valueError;
};
