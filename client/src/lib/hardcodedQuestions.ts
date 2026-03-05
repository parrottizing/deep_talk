export type Language = "en" | "es" | "de" | "fr";

export interface Question {
  id: number;
  en: string;
  es: string;
  de: string;
  fr: string;
}

export const questions: Question[] = [
  {
    id: 1,
    en: "What life experience has shaped you the most?",
    es: "¿Qué experiencia de vida te ha moldeado más?",
    de: "Welche Lebenserfahrung hat dich am meisten geprägt?",
    fr: "Quelle expérience de vie t'a le plus marqué?",
  },
  {
    id: 2,
    en: "If you could change one decision from your past, what would it be?",
    es: "Si pudieras cambiar una decisión de tu pasado, ¿cuál sería?",
    de: "Wenn du eine Entscheidung aus deiner Vergangenheit ändern könntest, welche wäre es?",
    fr: "Si tu pouvais changer une décision de ton passé, laquelle serait-ce?",
  },
  {
    id: 3,
    en: "What does a meaningful relationship look like to you?",
    es: "¿Cómo es una relación significativa para ti?",
    de: "Wie sieht für dich eine bedeutungsvolle Beziehung aus?",
    fr: "À quoi ressemble une relation significative pour toi?",
  },
  {
    id: 4,
    en: "What fear holds you back the most?",
    es: "¿Qué miedo te detiene más?",
    de: "Welche Angst hält dich am meisten zurück?",
    fr: "Quelle peur te retient le plus?",
  },
  {
    id: 5,
    en: "What would you do if you knew you couldn't fail?",
    es: "¿Qué harías si supieras que no puedes fallar?",
    de: "Was würdest du tun, wenn du wüsstest, dass du nicht scheitern kannst?",
    fr: "Que ferais-tu si tu savais que tu ne pouvais pas échouer?",
  },
  {
    id: 6,
    en: "What does success mean to you personally?",
    es: "¿Qué significa el éxito para ti personalmente?",
    de: "Was bedeutet Erfolg persönlich für dich?",
    fr: "Que signifie le succès pour toi personnellement?",
  },
  {
    id: 7,
    en: "Who has had the biggest impact on your values?",
    es: "¿Quién ha tenido el mayor impacto en tus valores?",
    de: "Wer hat den größten Einfluss auf deine Werte gehabt?",
    fr: "Qui a eu le plus grand impact sur tes valeurs?",
  },
  {
    id: 8,
    en: "What's something you believe that most people disagree with?",
    es: "¿Qué es algo en lo que crees pero con lo que la mayoría no está de acuerdo?",
    de: "Was glaubst du, womit die meisten Menschen nicht einverstanden sind?",
    fr: "Quelle est une chose en laquelle tu crois mais avec laquelle la plupart des gens ne sont pas d'accord?",
  },
  {
    id: 9,
    en: "If you could know the absolute truth about one thing, what would you ask?",
    es: "Si pudieras conocer la verdad absoluta sobre algo, ¿qué preguntarías?",
    de: "Wenn du die absolute Wahrheit über eine Sache wissen könntest, was würdest du fragen?",
    fr: "Si tu pouvais connaître la vérité absolue sur une chose, que demanderais-tu?",
  },
  {
    id: 10,
    en: "What part of yourself do you feel you have to hide most often?",
    es: "¿Qué parte de ti sientes que tienes que ocultar más a menudo?",
    de: "Welchen Teil von dir musst du am häufigsten verstecken?",
    fr: "Quelle partie de toi as-tu le plus souvent besoin de cacher?",
  },
  {
    id: 11,
    en: "What makes you feel most alive?",
    es: "¿Qué te hace sentir más vivo?",
    de: "Was lässt dich am lebendigsten fühlen?",
    fr: "Qu'est-ce qui te fait te sentir le plus vivant?",
  },
  {
    id: 12,
    en: "What's a belief you held strongly as a child that you no longer believe?",
    es: "¿Cuál es una creencia que tenías fuertemente de niño y que ya no crees?",
    de: "Welchen Glauben hattest du als Kind stark, den du jetzt nicht mehr hast?",
    fr: "Quelle est une croyance que tu avais fortement enfant et que tu ne crois plus?",
  },
  {
    id: 13,
    en: "If you could witness any event past, present or future, what would it be?",
    es: "Si pudieras presenciar cualquier evento pasado, presente o futuro, ¿cuál sería?",
    de: "Wenn du irgendein Ereignis aus Vergangenheit, Gegenwart oder Zukunft erleben könntest, welches wäre es?",
    fr: "Si tu pouvais assister à n'importe quel événement passé, présent ou futur, lequel serait-ce?",
  },
  {
    id: 14,
    en: "What would you want people to say about you at your funeral?",
    es: "¿Qué te gustaría que la gente dijera de ti en tu funeral?",
    de: "Was würdest du wollen, dass die Leute bei deiner Beerdigung über dich sagen?",
    fr: "Que voudrais-tu que les gens disent de toi à tes funérailles?",
  },
  {
    id: 15,
    en: "What's the most important lesson you've learned from a failure?",
    es: "¿Cuál es la lección más importante que has aprendido de un fracaso?",
    de: "Was ist die wichtigste Lektion, die du aus einem Misserfolg gelernt hast?",
    fr: "Quelle est la leçon la plus importante que tu as apprise d'un échec?",
  },
  {
    id: 16,
    en: "What aspect of your personality would you most like to change?",
    es: "¿Qué aspecto de tu personalidad te gustaría cambiar más?",
    de: "Welchen Aspekt deiner Persönlichkeit würdest du am liebsten ändern?",
    fr: "Quel aspect de ta personnalité aimerais-tu le plus changer?",
  },
  {
    id: 17,
    en: "What do you think happens after we die?",
    es: "¿Qué crees que pasa después de morir?",
    de: "Was denkst du, passiert nach dem Tod?",
    fr: "Que penses-tu qu'il se passe après la mort?",
  },
  {
    id: 18,
    en: "What's a dream you've given up on, and why?",
    es: "¿Cuál es un sueño que has abandonado y por qué?",
    de: "Welchen Traum hast du aufgegeben und warum?",
    fr: "Quel est un rêve que tu as abandonné, et pourquoi?",
  },
  {
    id: 19,
    en: "What does unconditional love mean to you?",
    es: "¿Qué significa el amor incondicional para ti?",
    de: "Was bedeutet bedingungslose Liebe für dich?",
    fr: "Que signifie l'amour inconditionnel pour toi?",
  },
  {
    id: 20,
    en: "If you had to describe your life purpose in one sentence, what would it be?",
    es: "Si tuvieras que describir el propósito de tu vida en una oración, ¿cuál sería?",
    de: "Wenn du deinen Lebenszweck in einem Satz beschreiben müsstest, welcher wäre es?",
    fr: "Si tu devais décrire le but de ta vie en une phrase, ce serait quoi?",
  },
];

export const languageNames: Record<Language, string> = {
  en: "English",
  es: "Español",
  de: "Deutsch",
  fr: "Français",
};
