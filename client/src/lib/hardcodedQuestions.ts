import { questionBanks, type QuestionLanguage } from "./questions";

export type Language = QuestionLanguage;

export type Question = {
  id: number;
} & Record<Language, string>;

const baseQuestions = questionBanks.en;

export const questions: Question[] = baseQuestions.map((englishQuestion, index) => {
  const question = { id: index + 1 } as Question;

  (Object.keys(questionBanks) as Language[]).forEach((languageCode) => {
    question[languageCode] = questionBanks[languageCode][index] ?? englishQuestion;
  });

  return question;
});

export const languageNames: Record<Language, string> = {
  en: "English",
  ru: "Русский",
  zh: "中文 (普通话)",
  yue: "廣東話",
  ja: "日本語",
  es: "Español",
  hi: "हिन्दी",
  ar: "العربية",
  it: "Italiano",
  ko: "한국어",
  fr: "Français",
  de: "Deutsch",
  vi: "Tiếng Việt",
  tl: "Tagalog",
  th: "ไทย",
};
