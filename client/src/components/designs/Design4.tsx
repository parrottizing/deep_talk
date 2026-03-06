import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { Globe2, RefreshCw, SkipBack, SkipForward } from "lucide-react";
import { questions, type Language, languageNames } from "@/lib/hardcodedQuestions";
import { createShuffledIndices } from "@/lib/questionOrder";
import { captureEvent } from "@/lib/analytics";
import { getUiText } from "@/lib/uiText";

interface Design4Props {
  onSwitchDesign: () => void;
  nextDesign: 3 | 4 | 5;
}

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    scale: 0.5,
    rotate: direction > 0 ? 20 : -20,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    rotate: 0,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
    scale: 0.5,
    rotate: direction > 0 ? -20 : 20,
  }),
};

const colors = [
  "from-yellow-400 to-orange-400",
  "from-green-400 to-teal-400",
  "from-blue-400 to-indigo-400",
  "from-pink-400 to-rose-400",
  "from-purple-400 to-violet-400",
];

const scrollbarGradients: Record<string, { start: string; end: string; hoverStart: string; hoverEnd: string }> = {
  "from-yellow-400 to-orange-400": {
    start: "#facc15",
    end: "#fb923c",
    hoverStart: "#eab308",
    hoverEnd: "#ea580c",
  },
  "from-green-400 to-teal-400": {
    start: "#4ade80",
    end: "#2dd4bf",
    hoverStart: "#22c55e",
    hoverEnd: "#0d9488",
  },
  "from-blue-400 to-indigo-400": {
    start: "#60a5fa",
    end: "#818cf8",
    hoverStart: "#3b82f6",
    hoverEnd: "#6366f1",
  },
  "from-pink-400 to-rose-400": {
    start: "#f472b6",
    end: "#fb7185",
    hoverStart: "#ec4899",
    hoverEnd: "#f43f5e",
  },
  "from-purple-400 to-violet-400": {
    start: "#c084fc",
    end: "#a78bfa",
    hoverStart: "#a855f7",
    hoverEnd: "#8b5cf6",
  },
};

const navButtonMotion = {
  whileHover: { scale: 1.06, y: -2 },
  whileTap: { scale: 0.92, y: 1 },
  transition: { type: "spring", stiffness: 500, damping: 26 },
} as const;

export default function Design4({ onSwitchDesign, nextDesign }: Design4Props) {
  const [questionOrder] = useState<number[]>(() => createShuffledIndices(questions.length));
  const [currentPosition, setCurrentPosition] = useState(0);
  const [language, setLanguage] = useState<Language>("en");
  const [direction, setDirection] = useState(0);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);

  const currentIndex = questionOrder[currentPosition] ?? 0;
  const currentQuestion = questions[currentIndex];
  const bgColor = colors[currentPosition % colors.length];
  const activeScrollbarGradient = scrollbarGradients[bgColor];
  const menuScrollStyle = {
    "--d4-scroll-start": activeScrollbarGradient.start,
    "--d4-scroll-end": activeScrollbarGradient.end,
    "--d4-scroll-hover-start": activeScrollbarGradient.hoverStart,
    "--d4-scroll-hover-end": activeScrollbarGradient.hoverEnd,
  } as CSSProperties;

  const handleNext = () => {
    const nextPosition = (currentPosition + 1) % questionOrder.length;
    setDirection(1);
    setCurrentPosition(nextPosition);
    captureEvent("core_action_completed", {
      action: "question_navigate",
      direction: "next",
      design_id: 4,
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
      design_id: 4,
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
    <div className={`h-[100dvh] overflow-hidden bg-gradient-to-br ${bgColor} flex flex-col transition-all duration-700`}>
      <div className="p-4 flex justify-between items-center">
        <h1 className="text-3xl font-black text-white drop-shadow-lg">DeepTalk</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              captureEvent("design_switch_clicked", {
                from_design: 4,
                to_design: nextDesign,
              });
              onSwitchDesign();
            }}
            className="px-2.5 py-2 rounded-2xl bg-white/90 hover:bg-white transition-all shadow-lg text-xs font-semibold text-gray-800 flex items-center gap-1"
            aria-label={`Switch to Design ${nextDesign}`}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            D{nextDesign}
          </button>
          <button
            onClick={() => setShowLanguageMenu(!showLanguageMenu)}
            className="p-2 rounded-2xl bg-white hover:bg-white/90 transition-all shadow-lg"
            aria-label="Choose language"
          >
            <span className={`w-8 h-8 rounded-full bg-gradient-to-br ${bgColor} flex items-center justify-center shadow-sm`}>
              <Globe2 className="w-5 h-5 text-white" />
            </span>
          </button>
        </div>
      </div>

      {showLanguageMenu && (
        <div
          className="design4-language-scroll absolute top-20 right-4 bg-white rounded-2xl shadow-2xl p-2 z-10 max-h-[70dvh] overflow-y-auto overscroll-contain"
          style={menuScrollStyle}
        >
          {(Object.keys(languageNames) as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => {
                setLanguage(lang);
                setShowLanguageMenu(false);
                captureEvent("language_changed", {
                  design_id: 4,
                  language: lang,
                });
              }}
              className={`block w-full text-left px-5 py-3 rounded-xl transition-all font-semibold ${
                language === lang
                  ? `bg-gradient-to-r ${bgColor} text-white`
                  : "hover:bg-gray-100"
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
                type: "spring",
                stiffness: 300,
                damping: 25,
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={handleSwipe}
              className="bg-white rounded-3xl shadow-2xl p-8 min-h-[400px] flex flex-col items-center justify-center cursor-grab active:cursor-grabbing"
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${bgColor} mb-6 flex items-center justify-center shadow-lg`}>
                <span className="text-2xl">💭</span>
              </div>
              <p className="text-xl text-gray-800 text-center leading-relaxed font-medium">
                {currentQuestion[language]}
              </p>
              <div className={`mt-8 px-6 py-3 bg-gradient-to-r ${bgColor} text-white rounded-full font-bold shadow-lg`}>
                Question {currentPosition + 1} of {questionOrder.length}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex gap-4 mt-8">
          <motion.button
            onClick={handlePrev}
            type="button"
            className="p-5 bg-white rounded-full shadow-xl transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            {...navButtonMotion}
          >
            <SkipBack className="w-7 h-7 text-gray-800" />
          </motion.button>
          <motion.button
            onClick={handleNext}
            type="button"
            className="p-5 bg-white rounded-full shadow-xl transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            {...navButtonMotion}
          >
            <SkipForward className="w-7 h-7 text-gray-800" />
          </motion.button>
        </div>

        <p className="mt-6 text-base text-white font-bold drop-shadow-lg">
          {getUiText(language, "swipeHint")}
        </p>
      </div>
    </div>
  );
}
