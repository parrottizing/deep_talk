// English fallback questions
export const fallbackQuestions = [
  "What's something you've never told anyone?",
  "What's a belief you had as a child that you now find ridiculous?",
  "If you could master one skill instantly, what would it be and why?",
  "What's something you strongly believe that most people disagree with?",
  "What life experience has shaped you the most, and how?",
  "If you could go back in time and change one decision, what would it be?",
  "What's the most important lesson you've learned in life so far?",
  "What's your biggest regret and why?",
  "What are you most grateful for in your life?",
  "What would you do differently if you knew nobody would judge you?",
  "What's your relationship with your parents like, and how has it evolved?",
  "What does success look like to you, and has your definition changed over time?",
  "What's a dream you've given up on, and do you regret it?",
  "When was the last time you felt truly alive?",
  "What parts of yourself do you hide from others and why?",
  "What's the most difficult conversation you've ever had?",
  "How do you think others perceive you vs. how you see yourself?",
  "What's a personal value you would never compromise on?",
  "When do you feel most like your authentic self?",
  "What's the most important thing you've learned from a past relationship?"
];

// Multi-language fallback questions
interface LanguageFallbacks {
  [languageCode: string]: string[];
}

export const multilanguageFallbacks: LanguageFallbacks = {
  // Spanish
  'es': [
    "¿Qué es algo que nunca le has contado a nadie?",
    "¿Qué creencia tenías de niño que ahora te parece ridícula?",
    "Si pudieras dominar una habilidad al instante, ¿cuál sería y por qué?",
    "¿Qué es algo que crees firmemente pero con lo que la mayoría de la gente no está de acuerdo?",
    "¿Qué experiencia de vida te ha moldeado más y cómo?",
    "¿Cuál es la lección más importante que has aprendido en la vida hasta ahora?",
    "¿De qué estás más agradecido en tu vida?",
    "¿Qué harías diferente si supieras que nadie te juzgaría?"
  ],
  
  // French
  'fr': [
    "Qu'est-ce que vous n'avez jamais dit à personne ?",
    "Quelle croyance aviez-vous enfant que vous trouvez maintenant ridicule ?",
    "Si vous pouviez maîtriser instantanément une compétence, laquelle serait-ce et pourquoi ?",
    "Quelle est votre plus grande leçon de vie jusqu'à présent ?",
    "De quoi êtes-vous le plus reconnaissant dans votre vie ?",
    "Que feriez-vous différemment si vous saviez que personne ne vous jugerait ?"
  ],
  
  // German
  'de': [
    "Was hast du noch nie jemandem erzählt?",
    "Welche Überzeugung hattest du als Kind, die du jetzt lächerlich findest?",
    "Wenn du eine Fähigkeit sofort meistern könntest, welche wäre es und warum?",
    "Was ist die wichtigste Lektion, die du bisher im Leben gelernt hast?",
    "Wofür bist du in deinem Leben am dankbarsten?",
    "Was würdest du anders machen, wenn du wüsstest, dass niemand dich beurteilen würde?"
  ],
  
  // Chinese
  'zh': [
    "有什么事是你从未告诉过任何人的？",
    "你小时候有什么信念现在觉得很荒谬？",
    "如果你能立刻掌握一项技能，会是什么，为什么？",
    "到目前为止，你在生活中学到的最重要的一课是什么？",
    "你在生活中最感激的是什么？",
    "如果你知道没有人会评判你，你会做出什么不同的选择？"
  ],
  
  // Russian
  'ru': [
    "Что вы никогда никому не рассказывали?",
    "Во что вы верили в детстве, что сейчас кажется смешным?",
    "Если бы вы могли мгновенно освоить один навык, что бы это было и почему?",
    "Какой самый важный урок вы извлекли из жизни до сих пор?",
    "За что вы больше всего благодарны в своей жизни?",
    "Что бы вы сделали по-другому, если бы знали, что никто вас не осудит?"
  ],
  
  // Japanese
  'ja': [
    "誰にも言ったことがないことは何ですか？",
    "子供の頃に信じていて、今では馬鹿げていると思うことは何ですか？",
    "もし一つのスキルを即座に習得できるとしたら、それは何で、なぜですか？",
    "今までの人生で学んだ最も重要な教訓は何ですか？",
    "あなたの人生で最も感謝していることは何ですか？",
    "誰もあなたを判断しないと知ったら、何を違うようにしますか？"
  ]
};
