import { favorites, type Favorite, type InsertFavorite, type Question, type InsertQuestion } from "@shared/schema";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getRandomQuestion(languageCode?: string): Promise<Question | undefined>;
  getFavoritesByUserId(userId: string): Promise<Favorite[]>;
  addFavorite(favorite: InsertFavorite): Promise<Favorite>;
  removeFavorite(id: number): Promise<boolean>;
  removeFavoriteByUserIdAndText(userId: string, questionText: string): Promise<boolean>;
  saveQuestion(question: InsertQuestion): Promise<Question>;
}

export class MemStorage implements IStorage {
  private questions: Map<number, Question>;
  private favorites: Map<number, Favorite>;
  private currentQuestionId: number;
  private currentFavoriteId: number;

  constructor() {
    this.questions = new Map();
    this.favorites = new Map();
    this.currentQuestionId = 1;
    this.currentFavoriteId = 1;
    
    // Add some fallback questions
    const fallbackQuestions = [
      "What's something you've never told anyone?",
      "What's a belief you had as a child that you now find ridiculous?",
      "If you could master one skill instantly, what would it be and why?",
      "What's something you strongly believe that most people disagree with?",
      "What life experience has shaped you the most, and how?",
      "If you could go back in time and change one decision, what would it be?",
      "What's the most important lesson you've learned in life so far?",
      "What's your biggest regret and why?",
      "What are you most grateful for in your life?",
      "What would you do differently if you knew nobody would judge you?"
    ];
    
    fallbackQuestions.forEach(text => {
      const id = this.currentQuestionId++;
      this.questions.set(id, {
        id,
        text,
        isFromGroq: false,
        languageCode: "en"
      });
    });
  }

  async getRandomQuestion(languageCode?: string): Promise<Question | undefined> {
    if (this.questions.size === 0) return undefined;
    
    let filteredQuestions = Array.from(this.questions.values());
    
    // If a language code is provided, filter questions by that language
    if (languageCode) {
      const languageQuestions = filteredQuestions.filter(q => q.languageCode === languageCode);
      
      // If we have questions in the requested language, use them
      // Otherwise, fall back to English questions
      if (languageQuestions.length > 0) {
        filteredQuestions = languageQuestions;
      } else {
        filteredQuestions = filteredQuestions.filter(q => q.languageCode === 'en');
      }
    }
    
    // If we still have no questions after filtering, return undefined
    if (filteredQuestions.length === 0) return undefined;
    
    const randomIndex = Math.floor(Math.random() * filteredQuestions.length);
    return filteredQuestions[randomIndex];
  }

  async getFavoritesByUserId(userId: string): Promise<Favorite[]> {
    return Array.from(this.favorites.values()).filter(
      favorite => favorite.userId === userId
    );
  }

  async addFavorite(insertFavorite: InsertFavorite): Promise<Favorite> {
    const id = this.currentFavoriteId++;
    const favorite: Favorite = { ...insertFavorite, id };
    this.favorites.set(id, favorite);
    return favorite;
  }

  async removeFavorite(id: number): Promise<boolean> {
    return this.favorites.delete(id);
  }

  async removeFavoriteByUserIdAndText(userId: string, questionText: string): Promise<boolean> {
    const favorite = Array.from(this.favorites.values()).find(
      fav => fav.userId === userId && fav.questionText === questionText
    );
    
    if (favorite) {
      return this.favorites.delete(favorite.id);
    }
    
    return false;
  }

  async saveQuestion(insertQuestion: InsertQuestion): Promise<Question> {
    const id = this.currentQuestionId++;
    const question: Question = { 
      ...insertQuestion, 
      id,
      isFromGroq: insertQuestion.isFromGroq ?? false,
      languageCode: insertQuestion.languageCode ?? 'en'
    };
    this.questions.set(id, question);
    return question;
  }
}

export const storage = new MemStorage();
