const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2022-04" -> "Apr 2022" */
export function formatMonth(isoMonth: string): string {
  const [year, month] = isoMonth.split('-').map(Number);
  return `${MONTHS[month - 1]} ${year}`;
}

/** Whole months from one ISO month to another (or to today when `to` is null). */
export function monthsBetween(from: string, to: string | null): number {
  const [fy, fm] = from.split('-').map(Number);
  const now = new Date();
  const [ty, tm] = to ? to.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1];
  return Math.max(0, (ty - fy) * 12 + (tm - fm));
}
