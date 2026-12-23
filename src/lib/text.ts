/** Twarde spacje po jednoliterowych spójnikach i przyimkach (polska typografia). */
export const nb = (t: string) => t.replace(/(^|[\s(„])([aiouwzAIOUWZ])\s+(?=\S)/g, "$1$2\u00A0");
