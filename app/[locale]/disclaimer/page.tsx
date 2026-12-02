import { redirect } from "@/i18n/navigation";
import type { Locale } from "@/lib/domain/locale";

export default async function DisclaimerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = (await params).locale as Locale;
  redirect({ href: "/about#disclaimer", locale });
}
