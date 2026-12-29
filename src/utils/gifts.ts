export const monthlyPlans = new Map([
  [10, 'P-7A7655419A920350MNBBQ2LY'],
  [25, 'P-6CH42287G5836352CNBBQ3FI'],
  [50, 'P-58C237025P0490838NBBQ4DI'],
  [100, 'P-2BE1995355362082ANBBQ4ZI'],
  [200, 'P-8US7059055961053YNBBQ5DY'],
  [500, 'P-32R44795XV328891SNBBRGOA'],
]);

// Format the exact entered dollars and cents without rounding the donor's gift.
export function giftAmount(input: string) {
  const value = input.trim();
  if (!/^\d{1,9}(\.\d{1,2})?$/.test(value) || Number(value) < 1) return null;
  return Number(value).toFixed(2);
}
