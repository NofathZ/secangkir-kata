import { defineRouting } from "next-intl/routing";
import { defaultLocale, enabledLocales } from "@/lib/domain/locale";

export { defaultLocale, enabledLocales as locales };
export type { Locale } from "@/lib/domain/locale";

export const routing = defineRouting({
  locales: enabledLocales,
  defaultLocale,
  localePrefix: "always",
});
