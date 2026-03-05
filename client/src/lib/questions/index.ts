import { questionBankDe } from "./de";
import { questionBankEn } from "./en";
import { questionBankEs } from "./es";
import { questionBankFr } from "./fr";
import { questionBankRu } from "./ru";

export const questionBanks = {
  en: questionBankEn,
  es: questionBankEs,
  de: questionBankDe,
  fr: questionBankFr,
  ru: questionBankRu,
} as const;

export type QuestionLanguage = keyof typeof questionBanks;
