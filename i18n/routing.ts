import { defineRouting } from "next-intl/routing";
import { defaultLocale, locales } from "@/lib/domain/locale";

export { defaultLocale, locales };
export type { Locale } from "@/lib/domain/locale";

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: "always",
});
