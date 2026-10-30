import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/domain/locale";

const howKeys = ["words", "review", "noAi", "bilingual"] as const;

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
      <h1 className="font-serif text-[38px] font-normal leading-[1.12] sm:text-[52px]">
        {t("title")}
      </h1>

      <div className="mt-8 space-y-5 font-serif text-[22px] leading-[1.7]">
        <p>{t("origin1")}</p>
        <p>{t("origin2")}</p>
      </div>

      <section aria-labelledby="how" className="mt-14">
        <h2 id="how" className="font-serif text-[30px] font-medium">
          {t("howHeading")}
        </h2>
        <ul className="mt-5 flex list-none flex-col gap-4 p-0">
          {howKeys.map((key) => (
            <li
              key={key}
              className="rounded-2xl border border-line bg-surface px-6 py-5"
            >
              <p className="font-semibold">{t(`how.${key}.title`)}</p>
              <p className="mt-1 text-base text-muted">{t(`how.${key}.body`)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="disclaimer"
        aria-labelledby="disclaimer-title"
        className="mt-14 scroll-mt-6 rounded-[20px] bg-warm p-7 text-warm-ink"
      >
        <h2
          id="disclaimer-title"
          className="font-serif text-[28px] font-medium"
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
        <h2 id="privacy-title" className="font-serif text-[30px] font-medium">
          {t("privacyHeading")}
        </h2>
        <p className="mt-4 text-muted">{t("privacy1")}</p>
        <p className="mt-3 text-muted">{t("privacy2")}</p>
      </section>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
        <p className="font-serif text-[22px] italic">{common("tagline")}</p>
        <Link
          href="/"
          className="inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-semibold text-white transition-colors hover:bg-accent-strong"
        >
          {t("cta")}
        </Link>
      </div>
    </main>
  );
}
