import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "./LocaleSwitcher";

const navLink =
  "inline-flex min-h-11 items-center px-3.5 text-ink transition-colors hover:text-accent";

export async function SiteHeader() {
  const [t, common] = await Promise.all([
    getTranslations("nav"),
    getTranslations("common"),
  ]);

  return (
    <header className="border-b border-line">
      <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-3 sm:px-10 sm:py-4">
        <Link
          href="/"
          className="font-serif text-[26px] italic text-ink sm:text-[28px]"
        >
          {common("siteName")}
        </Link>
        <div className="flex items-center gap-2">
          <nav aria-label={t("label")} className="flex items-center">
            <Link href="/topics" className={navLink}>
              {t("topics")}
            </Link>
            <Link href="/about" className={navLink}>
              {t("about")}
            </Link>
          </nav>
          <LocaleSwitcher />
        </div>
      </div>
    </header>
  );
}
