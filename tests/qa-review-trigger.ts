export function calculatePassRate(passed: number, total: number): number {
  if (total === 0) return 0;
  return (passed / total) * 100;
}
