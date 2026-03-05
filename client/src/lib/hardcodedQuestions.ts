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
  es: "Español",
  de: "Deutsch",
  fr: "Français",
  ru: "Русский",
};
