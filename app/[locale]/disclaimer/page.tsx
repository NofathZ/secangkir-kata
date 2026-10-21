import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/lib/domain/locale";

export default async function DisclaimerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);

  const t = await getTranslations("disclaimerPage");

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
        {t("title")}
      </h1>
      <p className="mt-6 leading-relaxed text-zinc-700">{t("intro")}</p>
      <p className="mt-4 leading-relaxed text-zinc-700">{t("notTherapy")}</p>

      <section className="mt-10 rounded-xl bg-zinc-50 p-5">
        <h2 className="text-sm font-medium uppercase tracking-wide text-zinc-500">
          {t("crisisHeading")}
        </h2>
        <p className="mt-2 leading-relaxed text-zinc-700">{t("crisisBody")}</p>
      </section>
    </main>
  );
}
