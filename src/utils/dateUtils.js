export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

export function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

export function toKey(y, m, d) {
  return `${y}-${m + 1}-${d}`;
}

export function isSameDay(a, b) {
  return a && b && a.y === b.y && a.m === b.m && a.d === b.d;
}

export function isBetween(cell, start, end) {
  if (!start || !end) return false;
  const c = new Date(cell.y, cell.m, cell.d);
  const s = new Date(start.y, start.m, start.d);
  const e = new Date(end.y, end.m, end.d);
  const [lo, hi] = s <= e ? [s, e] : [e, s];
  return c > lo && c < hi;
}

export function buildCalendarCells(year, month) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const cells = [];

  for (let i = 0; i < firstDay; i += 1) cells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(d);

  return cells;
}

export function getDateState(d, { year, month, startDate, endDate, selecting, hoverDate }) {
  if (!d) return null;
  const cell = { y: year, m: month, d };
  const eDate = selecting && hoverDate ? hoverDate : endDate;
  if (isSameDay(cell, startDate)) return "start";
  if (isSameDay(cell, eDate)) return "end";
  if (isBetween(cell, startDate, eDate)) return "between";
  return "none";
}

export function formatDate(dt, MONTHS) {
  return dt ? `${MONTHS[dt.m].slice(0, 3)} ${dt.d}, ${dt.y}` : "—";
}
