import localFont from "next/font/local";

// Rubik (SIL Open Font License, app/fonts/rubik-LICENSE.txt) for headings and large numbers on pages with the sugar stage.
// No preload: the drink route also serves pages that do not use it.
export const displayFont = localFont({
  src: "./fonts/rubik-latin-wght.woff2",
  weight: "300 900",
  display: "swap",
  preload: false,
  variable: "--font-display",
});
