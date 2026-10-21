import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function SiteFooter() {
  const [t, disclaimer] = await Promise.all([
    getTranslations("footer"),
    getTranslations("disclaimer"),
  ]);

  return (
    <footer className="mt-auto border-t border-zinc-200/70">
      <div className="mx-auto w-full max-w-3xl px-6 py-8 text-sm text-zinc-500">
        <p>{t("tagline")}</p>
        <p className="mt-3">
          {disclaimer("short")}{" "}
          <Link
            href="/disclaimer"
            className="underline underline-offset-4 transition-colors hover:text-zinc-700"
          >
            {disclaimer("linkLabel")}
          </Link>
        </p>
      </div>
    </footer>
  );
}
