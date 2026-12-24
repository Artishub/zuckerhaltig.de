// Puts a no-break space between a number and its unit, so "3 g" never splits across two lines.
export function keepUnits(text: string) {
  return text.replace(/(\d) (?=(?:g|ml|l|kcal|Liter|Prozent|Würfel)(?![\p{L}])|%)/gu, "$1\u00a0");
}
