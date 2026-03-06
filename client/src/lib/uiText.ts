import type { QuestionLanguage } from "./questions";

type UiTextKey = "swipeHint";

const defaultUiText: Record<UiTextKey, string> = {
  swipeHint: "Swipe or tap for next question",
};

const localizedUiText: Partial<Record<QuestionLanguage, Partial<Record<UiTextKey, string>>>> = {
  ru: {
    swipeHint: "Свайпните или нажмите, чтобы перейти к следующему вопросу",
  },
  zh: {
    swipeHint: "滑动或轻点查看下一个问题",
  },
  yue: {
    swipeHint: "滑動或點按即可查看下一條問題",
  },
  ja: {
    swipeHint: "スワイプまたはタップで次の質問へ",
  },
  es: {
    swipeHint: "Desliza o toca para la siguiente pregunta",
  },
  hi: {
    swipeHint: "अगले प्रश्न के लिए स्वाइप करें या टैप करें",
  },
  ar: {
    swipeHint: "اسحب أو اضغط للسؤال التالي",
  },
  it: {
    swipeHint: "Scorri o tocca per la prossima domanda",
  },
  ko: {
    swipeHint: "다음 질문으로 가려면 스와이프하거나 탭하세요",
  },
  fr: {
    swipeHint: "Glissez ou appuyez pour la question suivante",
  },
  de: {
    swipeHint: "Wische oder tippe für die nächste Frage",
  },
  vi: {
    swipeHint: "Vuốt hoặc chạm để xem câu hỏi tiếp theo",
  },
  tl: {
    swipeHint: "Mag-swipe o mag-tap para sa susunod na tanong",
  },
  th: {
    swipeHint: "ปัดหรือแตะเพื่อไปคำถามถัดไป",
  },
};

export const getUiText = (language: QuestionLanguage, key: UiTextKey): string => {
  return localizedUiText[language]?.[key] ?? defaultUiText[key];
};
