import { useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Globe2, RefreshCw } from "lucide-react";
import { questions, type Language, languageNames } from "@/lib/hardcodedQuestions";
import { createShuffledIndices } from "@/lib/questionOrder";
import { captureEvent } from "@/lib/analytics";
import { getUiText } from "@/lib/uiText";

interface Design5Props {
  onSwitchDesign: () => void;
  nextDesign: 3 | 4 | 5;
}

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    filter: "blur(10px)",
  }),
  center: {
    x: 0,
    opacity: 1,
    filter: "blur(0px)",
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
    filter: "blur(10px)",
  }),
};

const navButtonMotion = {
  whileHover: { scale: 1.06, y: -2 },
  whileTap: { scale: 0.92, y: 1 },
  transition: { type: "spring", stiffness: 500, damping: 26 },
} as const;

const INDICATOR_DOT_COUNT = 7;

export default function Design5({ onSwitchDesign, nextDesign }: Design5Props) {
  const [questionOrder] = useState<number[]>(() => createShuffledIndices(questions.length));
  const [currentPosition, setCurrentPosition] = useState(0);
  const [language, setLanguage] = useState<Language>("en");
  const [direction, setDirection] = useState(0);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);

  const currentIndex = questionOrder[currentPosition] ?? 0;
  const currentQuestion = questions[currentIndex];
  const indicatorActiveIndex =
    questionOrder.length > 1
      ? Math.round((currentPosition / (questionOrder.length - 1)) * (INDICATOR_DOT_COUNT - 1))
      : 0;

  const handleNext = () => {
    const nextPosition = (currentPosition + 1) % questionOrder.length;
    setDirection(1);
    setCurrentPosition(nextPosition);
    captureEvent("core_action_completed", {
      action: "question_navigate",
      direction: "next",
      design_id: 5,
      question_position: nextPosition + 1,
      language,
    });
  };

  const handlePrev = () => {
    const previousPosition = (currentPosition - 1 + questionOrder.length) % questionOrder.length;
    setDirection(-1);
    setCurrentPosition(previousPosition);
    captureEvent("core_action_completed", {
      action: "question_navigate",
      direction: "previous",
      design_id: 5,
      question_position: previousPosition + 1,
      language,
    });
  };

  const handleSwipe = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x > 100) {
      handlePrev();
    } else if (info.offset.x < -100) {
      handleNext();
    }
  };

  return (
    <div className="h-[100dvh] overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col">
      <div className="p-5 flex justify-between items-center backdrop-blur-sm bg-white/50">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">DeepTalk</h1>
          <p className="text-xs text-slate-500">Skip the small talk</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              captureEvent("design_switch_clicked", {
                from_design: 5,
                to_design: nextDesign,
              });
              onSwitchDesign();
            }}
            className="px-2.5 py-2 rounded-xl bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md transition-all text-xs font-semibold text-slate-700 flex items-center gap-1"
            aria-label={`Switch to Design ${nextDesign}`}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            D{nextDesign}
          </button>
          <button
            onClick={() => setShowLanguageMenu(!showLanguageMenu)}
            className="p-3 rounded-xl bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md transition-all"
            aria-label="Choose language"
          >
            <Globe2 className="w-5 h-5 text-slate-700" />
          </button>
        </div>
      </div>

      {showLanguageMenu && (
        <div className="design5-language-scroll absolute top-20 right-5 bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-2 z-10 border border-slate-200 max-h-[70dvh] overflow-y-auto overscroll-contain">
          {(Object.keys(languageNames) as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => {
                setLanguage(lang);
                setShowLanguageMenu(false);
                captureEvent("language_changed", {
                  design_id: 5,
                  language: lang,
                });
              }}
              className={`block w-full text-left px-4 py-3 rounded-xl transition-all ${
                language === lang
                  ? "bg-slate-800 text-white font-semibold"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              {languageNames[lang]}
            </button>
          ))}
        </div>
      )}

      <div className="flex-1 flex flex-col items-center justify-center p-6 overflow-hidden">
        <div className="w-full max-w-md">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.3 },
                filter: { duration: 0.3 },
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={handleSwipe}
              className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl p-10 min-h-[400px] flex flex-col items-center justify-center cursor-grab active:cursor-grabbing border border-white/50"
              style={{
                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1), inset 0 1px 2px rgba(255, 255, 255, 0.5)",
              }}
            >
              <div className="w-12 h-1 bg-slate-300 rounded-full mb-8" />
              <p className="text-2xl text-slate-800 text-center leading-relaxed">
                {currentQuestion[language]}
              </p>
              <div className="mt-8 flex items-center gap-2">
                <div className="flex gap-1">
                  {Array.from({ length: INDICATOR_DOT_COUNT }, (_, idx) => (
                    <div
                      key={idx}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === indicatorActiveIndex
                          ? "w-8 bg-slate-800"
                          : "w-1.5 bg-slate-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex gap-4 mt-8">
          <motion.button
            onClick={handlePrev}
            type="button"
            className="p-4 bg-white/70 backdrop-blur-xl rounded-full shadow-lg border border-white/50 transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300/90 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            {...navButtonMotion}
          >
            <ChevronLeft className="w-6 h-6 text-slate-700" />
          </motion.button>
          <motion.button
            onClick={handleNext}
            type="button"
            className="p-4 bg-white/70 backdrop-blur-xl rounded-full shadow-lg border border-white/50 transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300/90 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            {...navButtonMotion}
          >
            <ChevronRight className="w-6 h-6 text-slate-700" />
          </motion.button>
        </div>

        <p className="mt-6 text-sm text-slate-600">
          {getUiText(language, "swipeHint")}
        </p>
      </div>
    </div>
  );
}
