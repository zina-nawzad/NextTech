export type Locale = (typeof locales)[number];
export const locales = ["en", "ar", "he"] as const;
export const defaultLocale: Locale = "en";