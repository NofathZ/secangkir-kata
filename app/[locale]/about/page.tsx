import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/domain/locale";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: t("title") };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);

  const [t, d, common] = await Promise.all([
    getTranslations("about"),
    getTranslations("disclaimerPage"),
    getTranslations("common"),
  ]);

  return (
    <main
      id="main"
      className="mx-auto w-full max-w-[680px] flex-1 px-5 pb-20 pt-14 sm:px-6 sm:pt-[72px]"
    >
      <h1 className="font-display font-bold text-[38px] leading-[1.12] sm:text-[52px]">
        {t("title")}
      </h1>

      <div className="mt-8 space-y-5 text-xl leading-[1.7]">
        <p>{t("origin1")}</p>
        <p>{t("origin2")}</p>
      </div>

      <section
        id="disclaimer"
        aria-labelledby="disclaimer-title"
        className="mt-14 scroll-mt-6 rounded-[28px] border-2 border-ink bg-warm p-7 text-warm-ink"
      >
        <h2
          id="disclaimer-title"
          className="font-display font-bold text-[28px]"
        >
          {d("title")}
        </h2>
        <p className="mt-3">{d("intro")}</p>
        <p className="mt-3">{d("notTherapy")}</p>
        <p className="mt-3 font-semibold">{d("crisisHeading")}</p>
        <p>{d("crisisBody")}</p>
      </section>

      <section
        id="privacy"
        aria-labelledby="privacy-title"
        className="mt-14 scroll-mt-6"
      >
        <h2 id="privacy-title" className="font-display font-bold text-[30px]">
          {t("privacyHeading")}
        </h2>
        <p className="mt-4 text-muted">{t("privacy1")}</p>
        <p className="mt-3 text-muted">{t("privacy2")}</p>
      </section>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t-2 border-ink pt-8">
        <p className="text-xl">{common("tagline")}</p>
        <Link
          href="/"
          className="btn-primary"
        >
          {t("cta")}
        </Link>
      </div>
    </main>
  );
}
