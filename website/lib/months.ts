export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Turns 5 and 2025 into "May 2025". Either part can be missing. */
export const monthAndYear = (month?: number | null, year?: number | null) =>
  [month && MONTHS[month - 1], year].filter(Boolean).join(" ");
