"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { locales, type Locale } from "@/lib/domain/locale";

const labels: Record<Locale, string> = { en: "EN", id: "ID" };

export function LocaleSwitcher() {
  const activeLocale = useLocale() as Locale;
  const pathname = usePathname();
  const t = useTranslations("localeSwitcher");

  return (
    <nav
      aria-label={t("label")}
      className="flex overflow-hidden rounded-full border border-edge text-sm"
    >
      {locales.map((locale) => {
        const active = locale === activeLocale;
        return (
          <Link
            key={locale}
            href={pathname}
            locale={locale}
            aria-current={active ? "true" : undefined}
            className={`inline-flex min-h-10 min-w-11 items-center justify-center ${
              active
                ? "bg-accent font-semibold text-white"
                : "text-ink transition-colors hover:bg-chip"
            }`}
          >
            {labels[locale]}
          </Link>
        );
      })}
    </nav>
  );
}
