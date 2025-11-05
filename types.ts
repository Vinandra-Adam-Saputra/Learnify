
export type Language = 'en' | 'id';

export interface LessonCard {
  title: string;
  topic: string;
  summary: string;
  example: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: string;
  difficulty: 'basic' | 'intermediate' | 'advanced';
}

export interface LearningMaterial {
  language: Language;
  summary: string;
  lessons: LessonCard[];
  quiz: QuizQuestion[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
