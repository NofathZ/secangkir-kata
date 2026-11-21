export const locales = ["en", "id"] as const;

export type Locale = (typeof locales)[number];

export const enabledLocales = ["id"] as const satisfies readonly Locale[];

export const defaultLocale = "id" as const satisfies Locale;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
