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
    <nav aria-label={t("label")} className="flex items-center gap-1 text-xs">
      {locales.map((locale, index) => (
        <span key={locale} className="flex items-center gap-1">
          {index > 0 ? <span className="text-zinc-300">/</span> : null}
          <Link
            href={pathname}
            locale={locale}
            aria-current={locale === activeLocale ? "true" : undefined}
            className={
              locale === activeLocale
                ? "font-medium text-zinc-900"
                : "text-zinc-500 transition-colors hover:text-zinc-900"
            }
          >
            {labels[locale]}
          </Link>
        </span>
      ))}
    </nav>
  );
}
