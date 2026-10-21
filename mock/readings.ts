import type { Book, Reading } from "@/lib/domain/types";

const books = {
  meditations: {
    slug: "meditations",
    title: "Meditations",
    author: "Marcus Aurelius",
    originalLanguage: "grc",
    firstPublishedYear: 180,
    obtainUrl: "https://www.gutenberg.org/ebooks/2680",
  },
  theProphet: {
    slug: "the-prophet",
    title: "The Prophet",
    author: "Kahlil Gibran",
    originalLanguage: "en",
    firstPublishedYear: 1923,
    obtainUrl: "https://www.gutenberg.org/ebooks/58585",
  },
  lettersFromAStoic: {
    slug: "letters-from-a-stoic",
    title: "Letters from a Stoic",
    author: "Seneca",
    originalLanguage: "la",
    firstPublishedYear: 65,
    obtainUrl: "https://www.gutenberg.org/ebooks/56075",
  },
  essaysMontaigne: {
    slug: "essays",
    title: "Essays",
    author: "Michel de Montaigne",
    originalLanguage: "fr",
    firstPublishedYear: 1580,
    obtainUrl: "https://www.gutenberg.org/ebooks/3601",
  },
} satisfies Record<string, Book>;

export const readings: Reading[] = [
  {
    slug: "the-wound-you-keep-touching",
    type: "summary",
    rightsStatus: "public_domain",
    relevanceWeight: 90,
    book: books.meditations,
    topicKeys: ["heartbreak", "self-acceptance"],
    translations: {
      en: {
        title: "The wound you keep touching",
        summary:
          "Marcus Aurelius reminds himself that pain is often the story he tells about the pain, not the event itself.",
        reflection:
          "Heartbreak hurts because it is real. But the running commentary — 'I deserved it', 'I'll never be loved again' — is a second wound, made by us. Quieting that commentary does not erase the ache; it just keeps it from growing.",
        whyRelevant:
          "If you keep replaying the breakup in your head, this is about separating the hurt from the story you keep adding to it.",
      },
      id: {
        title: "Luka yang terus kau sentuh",
        summary:
          "Marcus Aurelius mengingatkan dirinya bahwa sering kali yang menyakitkan adalah cerita tentang rasa sakit itu, bukan peristiwanya.",
        reflection:
          "Patah hati terasa nyata, dan itu wajar. Tapi komentar yang berputar di kepala — 'aku memang pantas', 'aku tak akan dicintai lagi' — adalah luka kedua yang kita buat sendiri. Menenangkan komentar itu tak menghapus perihnya; ia hanya mencegahnya membesar.",
        whyRelevant:
          "Kalau kamu terus memutar ulang perpisahan di kepalamu, ini tentang memisahkan rasa sakit dari cerita yang terus kau tambahkan.",
      },
    },
  },
  {
    slug: "grief-is-love-with-nowhere-to-go",
    type: "reflection",
    rightsStatus: "public_domain",
    relevanceWeight: 95,
    book: books.theProphet,
    topicKeys: ["grief", "letting-go"],
    translations: {
      en: {
        title: "Grief is love with nowhere to go",
        summary:
          "Gibran writes that sorrow carves the space that joy later fills — that grief is not a failure, but proof of how deeply we loved.",
        reflection:
          "We are taught to move on quickly. But grief is not an obstacle to healing; it is healing. The ache is the shape of something you loved, still asking to exist.",
        whyRelevant:
          "When loss feels bottomless, this reframes it as the price and proof of love, not something broken inside you.",
      },
      id: {
        title: "Duka adalah cinta yang tak tahu ke mana",
        summary:
          "Gibran menulis bahwa kesedihan memahat ruang yang kelak diisi kegembiraan — duka bukan kegagalan, melainkan bukti betapa dalam kita mencintai.",
        reflection:
          "Kita diajari untuk cepat melupakan. Padahal duka bukan penghalang kesembuhan; ia justru kesembuhan itu sendiri. Rasa perihnya adalah bentuk dari sesuatu yang kau cintai, yang masih ingin ada.",
        whyRelevant:
          "Saat kehilangan terasa tanpa dasar, ini menempatkannya sebagai harga sekaligus bukti cinta, bukan tanda ada yang rusak dalam dirimu.",
      },
    },
  },
  {
    slug: "the-obstacle-is-the-path",
    type: "summary",
    rightsStatus: "public_domain",
    relevanceWeight: 80,
    book: books.meditations,
    topicKeys: ["career-setback", "growth-motivation"],
    translations: {
      en: {
        title: "The obstacle is the path",
        summary:
          "The Stoics treated every setback as material to work with rather than a wall to stop at.",
        reflection:
          "A failed project or a lost job looks like an ending. But it can also be the first honest feedback you have had in years — the moment the path finally tells you where it is not.",
        whyRelevant:
          "If work has knocked you down, this is about turning the setback into information instead of a verdict.",
      },
      id: {
        title: "Hambatan itu jalan itu sendiri",
        summary:
          "Kaum Stoa memandang setiap kemunduran sebagai bahan untuk diolah, bukan tembok untuk berhenti.",
        reflection:
          "Proyek yang gagal atau pekerjaan yang hilang tampak seperti akhir. Tapi ia bisa juga jadi umpan balik jujur pertamamu setelah sekian lama — momen saat jalan itu akhirnya memberi tahu di mana ia bukan.",
        whyRelevant:
          "Kalau pekerjaan menjatuhkanmu, ini tentang mengubah kemunduran jadi informasi, bukan vonis.",
      },
    },
  },
  {
    slug: "you-are-allowed-to-begin-again",
    type: "interpretation",
    rightsStatus: "original_interpretation",
    relevanceWeight: 85,
    book: books.lettersFromAStoic,
    topicKeys: ["letting-go", "growth-motivation", "self-acceptance"],
    translations: {
      en: {
        title: "You are allowed to begin again",
        summary:
          "Seneca's letters keep returning to the idea that it is never too late to start over, and that shame is a poor reason to stay still.",
        reflection:
          "Starting over feels like admitting you failed. But every honest beginning is a small act of self-respect — a decision that the story is not finished, and that you still get to write it.",
        whyRelevant:
          "If you feel like you have lost your place, this is permission to begin again without carrying the whole past as evidence against you.",
      },
      id: {
        title: "Kamu boleh memulai lagi",
        summary:
          "Surat-surat Seneca terus kembali pada gagasan bahwa tak pernah terlambat untuk memulai ulang, dan rasa malu bukan alasan yang baik untuk diam di tempat.",
        reflection:
          "Memulai ulang terasa seperti mengakui kegagalan. Tapi setiap awal yang jujur adalah bentuk kecil penghargaan pada diri sendiri — keputusan bahwa cerita ini belum selesai, dan kau masih boleh menulisnya.",
        whyRelevant:
          "Kalau kamu merasa kehilangan pijakan, ini izin untuk memulai lagi tanpa membawa seluruh masa lalu sebagai bukti yang memberatkan.",
      },
    },
  },
  {
    slug: "loneliness-is-not-worthlessness",
    type: "interpretation",
    rightsStatus: "original_interpretation",
    relevanceWeight: 76,
    book: books.essaysMontaigne,
    topicKeys: ["loneliness", "self-acceptance"],
    translations: {
      en: {
        title: "Loneliness is not worthlessness",
        summary:
          "Montaigne withdrew from the world and found that solitude, chosen consciously, can be a companion rather than a punishment.",
        reflection:
          "Loneliness whispers that you are alone because you are unlovable. That is a lie your pain tells you. Being alone and being unworthy are two different sentences, and only one of them is true.",
        whyRelevant:
          "When the silence starts to feel like proof you do not matter, this separates being alone from being unworthy.",
      },
      id: {
        title: "Kesepian bukan berarti tak berharga",
        summary:
          "Montaigne menarik diri dari dunia dan menemukan bahwa kesendirian yang dipilih dengan sadar bisa menjadi kawan, bukan hukuman.",
        reflection:
          "Kesepian berbisik bahwa kau sendirian karena tak layak dicintai. Itu dusta yang diceritakan rasa sakitmu. Sendirian dan tak berharga adalah dua kalimat berbeda, dan hanya satu yang benar.",
        whyRelevant:
          "Saat sunyi mulai terasa seperti bukti bahwa kau tak berarti, ini memisahkan kesendirian dari ketidakberhargaan.",
      },
    },
  },
  {
    slug: "anxiety-and-what-you-cannot-control",
    type: "interpretation",
    rightsStatus: "original_interpretation",
    relevanceWeight: 82,
    book: books.meditations,
    topicKeys: ["anxiety", "letting-go"],
    translations: {
      en: {
        title: "Anxiety and what you cannot control",
        summary:
          "Marcus Aurelius draws a line between what is yours to carry and what never was — and finds relief on one side of it.",
        reflection:
          "Anxiety is often a mind trying to solve a future it cannot hold. You can only act on the next hour. Everything past that is weather, not your responsibility.",
        whyRelevant:
          "If worry about tomorrow is swallowing today, this is a gentle way back to the only moment you can actually work with.",
      },
      id: {
        title: "Kecemasan dan hal yang tak bisa kau kendalikan",
        summary:
          "Marcus Aurelius menarik garis antara yang menjadi tanggunganmu dan yang sejak awal bukan milikmu — dan menemukan kelegaan di satu sisinya.",
        reflection:
          "Kecemasan sering kali pikiran yang berusaha menyelesaikan masa depan yang tak bisa digenggam. Kau hanya bisa bertindak untuk satu jam berikutnya. Selebihnya adalah cuaca, bukan tanggung jawabmu.",
        whyRelevant:
          "Kalau kekhawatiran akan besok menelan hari ini, ini jalan lembut kembali ke satu-satunya saat yang benar-benar bisa kau kerjakan.",
      },
    },
  },
];
