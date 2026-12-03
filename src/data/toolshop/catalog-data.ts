export const pliers = {
  query: 'Pliers',
  name: 'Pliers',
  quantity: 1,
} as const;

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export function formatUsd(amount: number): string {
  return usd.format(amount);
}
