import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

const footerLink =
  "inline-flex min-h-11 items-center px-3 transition-colors hover:text-accent";

export async function SiteFooter() {
  const [t, nav, common] = await Promise.all([
    getTranslations("footer"),
    getTranslations("nav"),
    getTranslations("common"),
  ]);

  return (
    <footer className="mt-auto border-t-2 border-ink bg-band">
      <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center justify-between gap-4 px-5 py-6 text-[15px] text-muted sm:px-10">
        <span className="font-display font-bold text-2xl text-ink">
          {common("siteName")}
        </span>
        <nav aria-label={t("label")} className="flex flex-wrap">
          <Link href="/about" className={footerLink}>
            {nav("about")}
          </Link>
          <Link href="/about#privacy" className={footerLink}>
            {t("privacy")}
          </Link>
          <Link href="/about#disclaimer" className={footerLink}>
            {t("disclaimer")}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
