import { z } from "zod";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

const groqResponseSchema = z.object({
  choices: z.array(
    z.object({
      message: z.object({
        content: z.string(),
      }),
    })
  ),
});

type GroqResponse = z.infer<typeof groqResponseSchema>;

export async function generateQuestion(languageCode: string = 'en'): Promise<string> {
  try {
    const apiKey = process.env.GROQ_API_KEY || "";
    
    if (!apiKey) {
      throw new Error("GROQ_API_KEY is not set");
    }

    // Create a language-specific instruction
    const languageInstruction = languageCode !== 'en' 
      ? `Write the question in ${getLanguageName(languageCode)} language only.` 
      : '';

    const response = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama3-70b-8192",
        messages: [
          {
            role: "system",
            content: `You are a facilitator of deep, meaningful conversations. Your task is to generate thought-provoking questions similar to those found in the 'F*ck Small Talk' card deck. These should be questions that inspire vulnerability, introspection, and authentic connection between people. Avoid small talk, superficial, or yes/no questions. Focus on creating a single deep question that will lead to substantial conversation and genuine sharing. ${languageInstruction}`
          },
          {
            role: "user",
            content: `Generate a single deep, thought-provoking question for a meaningful conversation. Make it concise (under 20 words if possible) but impactful. ${languageInstruction}`
          }
        ],
        temperature: 0.9,
        max_tokens: 80
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Groq API error: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    const validatedData = groqResponseSchema.parse(data);
    
    // Extract the question from the response
    const question = validatedData.choices[0].message.content.trim();
    
    // Clean up the question - remove quotes if present
    return question.replace(/^["'](.*)["']$/, "$1");
  } catch (error) {
    console.error("Error generating question:", error);
    throw error;
  }
}

// Helper function to get full language name from code
function getLanguageName(code: string): string {
  const languageMap: Record<string, string> = {
    'en': 'English',
    'es': 'Spanish',
    'zh': 'Chinese',
    'hi': 'Hindi',
    'ar': 'Arabic',
    'pt': 'Portuguese',
    'bn': 'Bengali',
    'ru': 'Russian',
    'ja': 'Japanese',
    'pa': 'Punjabi',
    'de': 'German',
    'jv': 'Javanese',
    'ko': 'Korean',
    'fr': 'French',
    'te': 'Telugu',
    'mr': 'Marathi',
    'tr': 'Turkish',
    'ta': 'Tamil',
    'vi': 'Vietnamese',
    'ur': 'Urdu',
    'it': 'Italian',
    'th': 'Thai',
    'gu': 'Gujarati',
    'pl': 'Polish',
    'fa': 'Persian',
    'uk': 'Ukrainian',
    'ro': 'Romanian',
    'nl': 'Dutch',
    'el': 'Greek',
    'sw': 'Swahili'
  };
  
  return languageMap[code] || 'English';
}
