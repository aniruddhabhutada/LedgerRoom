import { CALevel } from './types';

export const APP_NAME = "LedgerRoom";

export const CA_LEVELS = [
  { id: CALevel.FOUNDATION, label: "CA Foundation" },
  { id: CALevel.INTERMEDIATE, label: "CA Intermediate" },
  { id: CALevel.FINAL, label: "CA Final" },
];

export const MAX_PARTICIPANTS = 6;

export const DISCIPLINE_QUOTES = [
  "Discipline is doing what needs to be done, even if you don't want to do it.",
  "Success is the sum of small efforts, repeated day in and day out.",
  "The only bad study session is the one that didn't happen.",
  "Focus on the process, not the outcome.",
  "Motivation gets you going, but discipline keeps you growing.",
  "Don't stop when you're tired. Stop when you're done.",
  "Your future self is watching you right now through memories.",
  "Suffer the pain of discipline or suffer the pain of regret.",
  "Consistency is the code to the CA vault.",
  "Small daily discipline creates big results.",
  "Show up. Sit down. Study.",
  "Amateurs wait for inspiration. The disciplined just get to work.",
  "The distance between dreams and reality is called discipline."
];

// Fallback if needed, but we use the main list now
export const MOCK_QUOTES = DISCIPLINE_QUOTES;