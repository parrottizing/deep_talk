import { questionBankAr } from "./ar";
import { questionBankDe } from "./de";
import { questionBankEn } from "./en";
import { questionBankEs } from "./es";
import { questionBankFr } from "./fr";
import { questionBankHi } from "./hi";
import { questionBankIt } from "./it";
import { questionBankJa } from "./ja";
import { questionBankKo } from "./ko";
import { questionBankRu } from "./ru";
import { questionBankTh } from "./th";
import { questionBankTl } from "./tl";
import { questionBankVi } from "./vi";
import { questionBankYue } from "./yue";
import { questionBankZh } from "./zh";

export const questionBanks = {
  en: questionBankEn,
  ru: questionBankRu,
  zh: questionBankZh,
  yue: questionBankYue,
  ja: questionBankJa,
  es: questionBankEs,
  hi: questionBankHi,
  ar: questionBankAr,
  it: questionBankIt,
  ko: questionBankKo,
  fr: questionBankFr,
  de: questionBankDe,
  vi: questionBankVi,
  tl: questionBankTl,
  th: questionBankTh,
} as const;

export type QuestionLanguage = keyof typeof questionBanks;
