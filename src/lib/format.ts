/** "€1,950": a price in euro. */
export function euro(amount: number): string {
  return `€${amount.toLocaleString("en-IE")}`;
}
