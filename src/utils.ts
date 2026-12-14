export const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export const generateRandomWeight = (featuresCount: number) => {
  return Array.from({ length: featuresCount }, () => Math.random() * 2 - 1);
};

export const generateRandomBias = () => {
  return Math.random() * 2 - 1;
};

export const normalizeValue = (column: number[]) => {
  const min = Math.min(...column);
  const max = Math.max(...column);
  const range = max - min;

  if (range === 0) {
    return {
      normalized: column.map(() => 0),
      min,
      max,
    };
  }

  const normalized = column.map((val) => (val - min) / range);
  return { normalized, min, max };
};

export const normalizeWithBounds = (
  value: number,
  min: number,
  max: number,
) => {
  if (max === min) return 0;
  return (value - min) / (max - min);
};

export const denormalizeValue = (value: number, min: number, max: number) => {
  return value * (max - min) + min;
};

export const formatNumberWithSpaces = (value: number): string => {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 20,
  })
    .format(value)
    .replaceAll(",", " ");
};
