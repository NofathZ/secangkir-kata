import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "./LocaleSwitcher";

export async function SiteHeader() {
  const [t, common] = await Promise.all([
    getTranslations("nav"),
    getTranslations("common"),
  ]);

  return (
    <header className="border-b border-zinc-200/70">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-6 py-4">
        <Link
          href="/"
          className="text-sm font-medium tracking-tight text-zinc-900"
        >
          {common("siteName")}
        </Link>
        <div className="flex items-center gap-5 text-sm">
          <nav className="flex items-center gap-4">
            <Link
              href="/"
              className="text-zinc-600 transition-colors hover:text-zinc-900"
            >
              {t("home")}
            </Link>
            <Link
              href="/topics"
              className="text-zinc-600 transition-colors hover:text-zinc-900"
            >
              {t("topics")}
            </Link>
          </nav>
          <LocaleSwitcher />
        </div>
      </div>
    </header>
  );
}
