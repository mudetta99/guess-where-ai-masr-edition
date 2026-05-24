/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface QuizQuestion {
  fact: string;
  correct_answer: string;
  choices: string[];
}

export interface RoundResult {
  question: QuizQuestion;
  selectedAnswer: string;
  isCorrect: boolean;
}

export type GameStatus = "setup" | "loading" | "playing" | "answered" | "finished";

export interface GameState {
  apiKey: string;
  useGlobalKey: boolean;
  hasServerKey: boolean;
  status: GameStatus;
  currentRound: number;
  score: number;
  currentQuestion: QuizQuestion | null;
  selectedAnswer: string | null;
  playedCities: string[];
  history: RoundResult[];
  error: string | null;
  language: "ar" | "en";
}
