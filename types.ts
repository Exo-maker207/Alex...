
export enum QuizState {
  LESSON_SELECTION = 'LESSON_SELECTION',
  SUBJECT_SELECTED = 'SUBJECT_SELECTED',
  NOT_STARTED = 'NOT_STARTED',
  IN_PROGRESS = 'IN_PROGRESS',
  FINISHED = 'FINISHED',
}

export interface Question {
  questionText: string;
  options: string[];
  correctAnswer: string;
  imagePrompt?: string;
  imageUrl?: string;
}

export interface Message {
  id: string;
  sender: 'tutor' | 'user';
  text?: string;
  isQuestion?: boolean;
  questionData?: Question;
  questionNumber?: number;
}
