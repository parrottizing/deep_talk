import { deepQuestionsEn } from "./deepQuestions";

export type Language = "en" | "es" | "de" | "fr";

export interface Question {
  id: number;
  en: string;
  es: string;
  de: string;
  fr: string;
}

// English-only source for now. Other language fields mirror English to keep UI compatibility.
export const questions: Question[] = deepQuestionsEn.map((question, index) => ({
  id: index + 1,
  en: question,
  es: question,
  de: question,
  fr: question,
}));

export const languageNames: Record<Language, string> = {
  en: "English",
  es: "Español",
  de: "Deutsch",
  fr: "Français",
};
