import type { Locale, Topic } from "@/lib/domain/types";
import { normalizeText } from "./normalize";

const intentMap: Record<Locale, Record<string, string[]>> = {
  en: {
    "breakup": ["heartbreak"],
    "break up": ["heartbreak"],
    "broke up": ["heartbreak"],
    "heartbreak": ["heartbreak"],
    "heartbroken": ["heartbreak"],
    "dump": ["heartbreak"],
    "rejected": ["heartbreak"],
    "rejection": ["heartbreak"],
    "cant move on": ["heartbreak", "letting-go"],
    "move on": ["letting-go"],
    "let go": ["letting-go"],
    "letting go": ["letting-go"],
    "grief": ["grief"],
    "grieving": ["grief"],
    "loss": ["grief"],
    "lost someone": ["grief"],
    "death": ["grief"],
    "mourning": ["grief"],
    "self worth": ["self-acceptance"],
    "self-esteem": ["self-acceptance"],
    "worthless": ["self-acceptance"],
    "not good enough": ["self-acceptance"],
    "insecure": ["self-acceptance"],
    "lonely": ["loneliness"],
    "alone": ["loneliness"],
    "loneliness": ["loneliness"],
    "anxious": ["anxiety"],
    "anxiety": ["anxiety"],
    "panic": ["anxiety"],
    "worried": ["anxiety"],
    "overthinking": ["anxiety"],
    "job": ["career-setback"],
    "fired": ["career-setback"],
    "failed": ["career-setback"],
    "failure": ["career-setback"],
    "career": ["career-setback"],
    "burnout": ["career-setback", "growth-motivation"],
    "motivation": ["growth-motivation"],
    "hopeless": ["growth-motivation"],
    "stuck": ["growth-motivation"],
    "give up": ["growth-motivation"],
  },
  id: {
    "putus": ["heartbreak"],
    "patah hati": ["heartbreak"],
    "mantan": ["heartbreak"],
    "ditinggal": ["heartbreak"],
    "dikhianati": ["heartbreak"],
    "selingkuh": ["heartbreak"],
    "ditolak": ["heartbreak"],
    "gagal move on": ["heartbreak", "letting-go"],
    "move on": ["letting-go", "heartbreak"],
    "lupakan": ["letting-go"],
    "melepaskan": ["letting-go"],
    "melepas": ["letting-go"],
    "relakan": ["letting-go"],
    "memaafkan": ["letting-go"],
    "duka": ["grief"],
    "berduka": ["grief"],
    "kehilangan": ["grief"],
    "kematian": ["grief"],
    "meninggal": ["grief"],
    "harga diri": ["self-acceptance"],
    "percaya diri": ["self-acceptance"],
    "tak berharga": ["self-acceptance"],
    "tidak berharga": ["self-acceptance"],
    "tidak cukup baik": ["self-acceptance"],
    "kesepian": ["loneliness"],
    "sepi": ["loneliness"],
    "sendiri": ["loneliness"],
    "cemas": ["anxiety"],
    "kecemasan": ["anxiety"],
    "khawatir": ["anxiety"],
    "panik": ["anxiety"],
    "overthinking": ["anxiety"],
    "kerja": ["career-setback"],
    "pekerjaan": ["career-setback"],
    "gagal": ["career-setback"],
    "kegagalan": ["career-setback"],
    "dipecat": ["career-setback"],
    "phk": ["career-setback"],
    "semangat": ["growth-motivation"],
    "motivasi": ["growth-motivation"],
    "menyerah": ["growth-motivation"],
    "buntu": ["growth-motivation"],
    "putus asa": ["growth-motivation"],
  },
};

export function mapIntentToTopics(query: string, locale: Locale): string[] {
  const normalized = normalizeText(query);
  if (!normalized) return [];
  const padded = ` ${normalized} `;
  const keys = new Set<string>();
  for (const [phrase, topicKeys] of Object.entries(intentMap[locale])) {
    if (padded.includes(` ${phrase} `)) {
      topicKeys.forEach((key) => keys.add(key));
    }
  }
  return [...keys];
}

export function topicsFromLabels(
  query: string,
  locale: Locale,
  topics: Topic[],
): string[] {
  const normalized = normalizeText(query);
  if (!normalized) return [];
  const queryTokens = new Set(normalized.split(" ").filter(Boolean));
  const keys: string[] = [];
  for (const topic of topics) {
    const label = normalizeText(topic.translations[locale].label);
    const labelTokens = label.split(" ").filter((token) => token.length >= 4);
    const hit =
      normalized.includes(label) ||
      labelTokens.some((token) => queryTokens.has(token));
    if (hit) keys.push(topic.key);
  }
  return keys;
}
