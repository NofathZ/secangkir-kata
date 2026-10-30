import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <main
      id="main"
      className="mx-auto flex w-full max-w-[680px] flex-1 flex-col items-center justify-center px-6 py-24 text-center"
    >
      <h1 className="font-serif text-[38px] font-normal leading-[1.15]">
        {t("title")}
      </h1>
      <p className="mt-3 text-lg text-muted">{t("body")}</p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-semibold text-white transition-colors hover:bg-accent-strong"
      >
        {t("backHome")}
      </Link>
    </main>
  );
}
