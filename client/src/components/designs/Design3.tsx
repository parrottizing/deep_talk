import { useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, Globe, RefreshCw } from "lucide-react";
import { questions, type Language, languageNames } from "@/lib/hardcodedQuestions";
import { createShuffledIndices } from "@/lib/questionOrder";
import { captureEvent } from "@/lib/analytics";
import { getUiText } from "@/lib/uiText";

interface Design3Props {
  onSwitchDesign: () => void;
  nextDesign: 3 | 4 | 5;
}

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    rotateY: direction > 0 ? 45 : -45,
  }),
  center: {
    x: 0,
    opacity: 1,
    rotateY: 0,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
    rotateY: direction > 0 ? -45 : 45,
  }),
};

const navButtonMotion = {
  whileHover: { scale: 1.06, y: -2 },
  whileTap: { scale: 0.92, y: 1 },
  transition: { type: "spring", stiffness: 500, damping: 26 },
} as const;

export default function Design3({ onSwitchDesign, nextDesign }: Design3Props) {
  const [questionOrder] = useState<number[]>(() => createShuffledIndices(questions.length));
  const [currentPosition, setCurrentPosition] = useState(0);
  const [language, setLanguage] = useState<Language>("en");
  const [direction, setDirection] = useState(0);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);

  const currentIndex = questionOrder[currentPosition] ?? 0;
  const currentQuestion = questions[currentIndex];

  const handleNext = () => {
    const nextPosition = (currentPosition + 1) % questionOrder.length;
    setDirection(1);
    setCurrentPosition(nextPosition);
    captureEvent("core_action_completed", {
      action: "question_navigate",
      direction: "next",
      design_id: 3,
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
      design_id: 3,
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
    <div className="h-[100dvh] overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 flex flex-col">
      <div className="p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
          DeepTalk
        </h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              captureEvent("design_switch_clicked", {
                from_design: 3,
                to_design: nextDesign,
              });
              onSwitchDesign();
            }}
            className="px-2.5 py-2 rounded-full border-2 border-cyan-400/80 hover:bg-cyan-400/20 transition-all text-cyan-300 text-xs font-semibold flex items-center gap-1"
            aria-label={`Switch to Design ${nextDesign}`}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            D{nextDesign}
          </button>
          <button
            onClick={() => setShowLanguageMenu(!showLanguageMenu)}
            className="group relative p-[2px] rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 shadow-[0_0_16px_rgba(34,211,238,0.45)] transition-all hover:shadow-[0_0_22px_rgba(168,85,247,0.45)]"
            aria-label="Choose language"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-900/90 border border-cyan-300/40">
              <Globe className="w-5 h-5 text-cyan-300" />
            </span>
          </button>
        </div>
      </div>

      {showLanguageMenu && (
        <div className="design3-language-scroll absolute top-16 right-4 bg-gray-800/95 backdrop-blur-md rounded-xl shadow-2xl p-2 z-10 border border-cyan-400/30 max-h-[70dvh] overflow-y-auto overscroll-contain">
          {(Object.keys(languageNames) as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => {
                setLanguage(lang);
                setShowLanguageMenu(false);
                captureEvent("language_changed", {
                  design_id: 3,
                  language: lang,
                });
              }}
              className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                language === lang
                  ? "bg-gradient-to-r from-cyan-400 to-purple-400 text-gray-900 font-semibold"
                  : "text-gray-300 hover:bg-gray-700"
              }`}
            >
              {languageNames[lang]}
            </button>
          ))}
        </div>
      )}

      <div className="flex-1 flex flex-col items-center justify-center p-6 overflow-hidden">
        <div className="w-full max-w-md" style={{ perspective: "1000px" }}>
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
                rotateY: { duration: 0.3 },
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={handleSwipe}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl p-10 min-h-[400px] flex flex-col items-center justify-center cursor-grab active:cursor-grabbing border-2 border-cyan-400/30"
              style={{
                boxShadow: "0 0 40px rgba(34, 211, 238, 0.3)",
              }}
            >
              <p className="text-2xl text-gray-100 text-center leading-relaxed">
                {currentQuestion[language]}
              </p>
              <div className="mt-8 px-4 py-2 bg-gradient-to-r from-cyan-400 to-purple-400 text-gray-900 rounded-full text-sm font-bold">
                {currentPosition + 1} / {questionOrder.length}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex gap-6 mt-8">
          <motion.button
            onClick={handlePrev}
            type="button"
            className="p-4 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-full shadow-lg transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            {...navButtonMotion}
          >
            <ArrowLeft className="w-6 h-6 text-gray-900" />
          </motion.button>
          <motion.button
            onClick={handleNext}
            type="button"
            className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full shadow-lg transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            {...navButtonMotion}
          >
            <ArrowRight className="w-6 h-6 text-white" />
          </motion.button>
        </div>

        <p className="mt-6 text-sm text-cyan-400 font-medium">
          {getUiText(language, "swipeHint")}
        </p>
      </div>
    </div>
  );
}
