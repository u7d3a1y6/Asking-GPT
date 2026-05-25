export interface MemoryFact {
  id: string;
  category: string;
  fact: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "assistant" | "system";
  text: string;
  timestamp: string;
  image?: string;
  isLoading?: boolean;
  sentiment?: {
    emotion: string;
    score: number;
    color: string;
  };
  attachments?: {
    name: string;
    type: string;
    url: string;
  }[];
}

export interface ScreenTemplate {
  id: string;
  name: string;
  category: string;
  src: string;
  description: string;
}

export interface TimelineLayer {
  id: string;
  type: "video" | "audio" | "filter" | "text";
  name: string;
  start: number; // in seconds
  duration: number; // in seconds
  color: string;
}

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  difficulty: "easy" | "medium" | "hard";
  reviewed?: boolean;
}

export interface StudySession {
  hoursLeft: number;
  minutesLeft: number;
  isTimerRunning: boolean;
  topic: string;
  flashcards: Flashcard[];
}

export interface WorkoutPlan {
  id: string;
  name: string;
  duration: string;
  calories: number;
  steps: string[];
}

export interface MealRecipe {
  id: string;
  day: string;
  mealType: "breakfast" | "lunch" | "dinner" | "snack";
  title: string;
  calories: number;
  ingredients: string[];
}

export interface DeviceState {
  id: string;
  name: string;
  platform: "Mobile" | "Tablet" | "Desktop" | "Hub";
  status: "connected" | "offline";
  lastSync: string;
}

export interface S_PenStroke {
  points: { x: number; y: number; pressure: number }[];
  color: string;
  width: number;
}
