export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  const MS_PER_DAY = 24 * 60 * 60 * 1000;

  const dueDay = Date.UTC(
    dueDate.getUTCFullYear(),
    dueDate.getUTCMonth(),
    dueDate.getUTCDate(),
  );

  const returnDay = Date.UTC(
    returnDate.getUTCFullYear(),
    returnDate.getUTCMonth(),
    returnDate.getUTCDate(),
  );

  const daysLate = Math.max(
    0,
    Math.ceil((returnDay - dueDay) / MS_PER_DAY),
  );

  return daysLate * ratePerDay;
}
