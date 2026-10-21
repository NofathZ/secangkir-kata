import type { Locale } from "@/lib/domain/types";

const stopwords: Record<Locale, Set<string>> = {
  en: new Set([
    "the", "a", "an", "and", "or", "but", "to", "of", "in", "on", "for",
    "with", "is", "are", "am", "was", "were", "be", "as", "at", "so", "do",
    "does", "have", "has", "had", "i", "me", "my", "it", "this", "that", "you",
    "your", "we", "us", "they", "he", "she", "them", "his", "her", "its", "not",
    "no", "cant", "cannot", "just", "really", "feel", "feeling", "felt",
  ]),
  id: new Set([
    "yang", "dan", "atau", "tapi", "di", "ke", "dari", "untuk", "dengan",
    "pada", "ini", "itu", "aku", "saya", "kamu", "dia", "kami", "kita",
    "mereka", "adalah", "ada", "tak", "tidak", "bukan", "juga", "sudah",
    "belum", "masih", "akan", "bisa", "dapat", "karena", "kalau", "jika",
    "saat", "ketika", "lagi", "nya", "gak", "ga", "nggak", "tuh", "sih",
    "oleh", "sebagai", "agar", "supaya", "dalam", "atas", "bawah", "sangat",
    "banget", "lebih", "paling", "baru", "terus", "pun", "ya", "rasa",
    "merasa", "perasaan",
  ]),
};

export function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function tokenize(input: string, locale: Locale): string[] {
  const normalized = normalizeText(input);
  if (!normalized) return [];
  const stop = stopwords[locale];
  return normalized
    .split(" ")
    .filter((token) => token.length > 0 && !stop.has(token));
}
