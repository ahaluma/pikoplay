// Number ranges, from small to large. A number belongs to the smallest range it fits in.
export const RANGES = [3, 5, 10, 20];
export const rangeOf = (n) => RANGES.find((r) => n <= r) ?? 20;
