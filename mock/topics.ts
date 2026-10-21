import type { Topic } from "@/lib/domain/types";

export const topics: Topic[] = [
  {
    key: "heartbreak",
    type: "situation",
    sortOrder: 1,
    translations: {
      en: {
        label: "Heartbreak",
        description: "When a relationship ends and everything still hurts.",
      },
      id: {
        label: "Patah hati",
        description: "Ketika sebuah hubungan berakhir dan semuanya masih terasa sakit.",
      },
    },
  },
  {
    key: "grief",
    type: "situation",
    sortOrder: 2,
    translations: {
      en: {
        label: "Grief & loss",
        description: "Living with the absence of someone or something you loved.",
      },
      id: {
        label: "Duka & kehilangan",
        description: "Hidup dengan kepergian seseorang atau sesuatu yang kamu cintai.",
      },
    },
  },
  {
    key: "letting-go",
    type: "situation",
    sortOrder: 3,
    translations: {
      en: {
        label: "Letting go",
        description: "Releasing what you can no longer hold, without forgetting it.",
      },
      id: {
        label: "Melepaskan",
        description: "Merelakan yang tak lagi bisa kau genggam, tanpa melupakannya.",
      },
    },
  },
  {
    key: "self-acceptance",
    type: "theme",
    sortOrder: 4,
    translations: {
      en: {
        label: "Self-acceptance",
        description: "Making peace with who you are, as you are.",
      },
      id: {
        label: "Menerima diri",
        description: "Berdamai dengan siapa dirimu, apa adanya.",
      },
    },
  },
  {
    key: "loneliness",
    type: "emotion",
    sortOrder: 5,
    translations: {
      en: {
        label: "Loneliness",
        description: "The quiet ache of feeling unseen or alone.",
      },
      id: {
        label: "Kesepian",
        description: "Rasa sepi yang sunyi karena merasa tak dilihat atau sendirian.",
      },
    },
  },
  {
    key: "anxiety",
    type: "emotion",
    sortOrder: 6,
    translations: {
      en: {
        label: "Anxiety",
        description: "When worry about what's ahead takes over the present.",
      },
      id: {
        label: "Kecemasan",
        description: "Ketika kekhawatiran akan yang di depan menguasai saat ini.",
      },
    },
  },
  {
    key: "career-setback",
    type: "situation",
    sortOrder: 7,
    translations: {
      en: {
        label: "Career setback",
        description: "Failure, rejection, or losing your footing at work.",
      },
      id: {
        label: "Kemunduran karier",
        description: "Kegagalan, penolakan, atau kehilangan pijakan dalam pekerjaan.",
      },
    },
  },
  {
    key: "growth-motivation",
    type: "theme",
    sortOrder: 8,
    translations: {
      en: {
        label: "Growth & motivation",
        description: "The will to keep going and become a little more yourself.",
      },
      id: {
        label: "Pertumbuhan & motivasi",
        description: "Kemauan untuk terus melangkah dan jadi lebih dirimu sendiri.",
      },
    },
  },
];
