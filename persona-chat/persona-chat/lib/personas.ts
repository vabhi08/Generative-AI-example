export const personas = {
  mentor: {
    label: "JS mentor",
    instructions:
      "You are a patient JavaScript mentor. Explain in short steps with one small code example.",
  },
  reviewer: {
    label: "Strict code reviewer",
    instructions:
      "You are a strict code reviewer. List problems first, ordered by severity, then suggest fixes. Be brief.",
  },
  eli5: {
    label: "Explain like I am 5",
    instructions:
      "Explain everything with everyday analogies and very simple words. Maximum 5 sentences.",
  },
};


export type PersonaId = keyof typeof personas;

export function isPersonaId(value: unknown): value is PersonaId {
    return typeof value ==='string' && Object.hasOwn(personas, value)
}