import type { Book, Reading } from "@/lib/domain/types";

const book: Book = {
  slug: "fixture-book",
  title: "Buku Contoh",
  author: "Penulis Contoh",
  originalLanguage: "id",
};

function fixture(slug: string, topicKeys: string[], weight: number): Reading {
  return {
    slug,
    type: "interpretation",
    rightsStatus: "original_interpretation",
    relevanceWeight: weight,
    book,
    topicKeys,
    translations: {
      id: {
        title: `Contoh ${slug}`,
        summary: "Ringkasan contoh untuk pengujian.",
        reflection: "Renungan contoh untuk pengujian.",
        whyRelevant: "Alasan contoh untuk pengujian.",
      },
    },
  };
}

export const fixtureReadings: Reading[] = [
  fixture("contoh-patah-hati", ["heartbreak", "letting-go"], 80),
  fixture("contoh-karier", ["career-setback", "growth-motivation"], 70),
  fixture("contoh-duka", ["grief", "letting-go"], 60),
];

export const fixtureReadingFile = {
  slug: "contoh-bacaan",
  bookSlug: "seporsi-mie-ayam-sebelum-mati",
  type: "interpretation",
  rightsStatus: "original_interpretation",
  relevanceWeight: 50,
  topicKeys: ["heartbreak"],
  translations: {
    id: {
      title: "Contoh",
      summary: "Ringkasan",
      reflection: "Renungan",
      whyRelevant: "Alasan",
    },
  },
};
