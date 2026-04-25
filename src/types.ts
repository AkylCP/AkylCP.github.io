import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type Subject = 'Math' | 'Physics' | 'English' | 'Computer Science' | 'Biology' | 'History' | 'Geography';

export interface UserProfile {
  id: string;
  username: string;
  grade: number;
  avatar_url?: string;
  organization?: string;
  coins: number;
  elo: Record<string, number>;
  created_at: string;
}

export interface Question {
  id: string;
  subject: Subject;
  grade: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface GameState {
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  startTime: number;
  isFinished: boolean;
}

export type AppTab = 'game' | 'rating' | 'profile' | 'store';
