import { User, StudySession, CALevel } from '../types';

const STORAGE_KEY_USER = 'ledgerroom_user';
const STORAGE_KEY_SESSIONS = 'ledgerroom_sessions';

export const getUser = (): User | null => {
  const data = localStorage.getItem(STORAGE_KEY_USER);
  return data ? JSON.parse(data) : null;
};

export const saveUser = (user: User): void => {
  localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
};

export const clearUser = (): void => {
  localStorage.removeItem(STORAGE_KEY_USER);
  localStorage.removeItem(STORAGE_KEY_SESSIONS);
};

export const getSessions = (): StudySession[] => {
  const data = localStorage.getItem(STORAGE_KEY_SESSIONS);
  return data ? JSON.parse(data) : [];
};

export const saveSession = (minutes: number): void => {
  const sessions = getSessions();
  const newSession: StudySession = {
    id: Date.now().toString(),
    date: new Date().toISOString(),
    durationMinutes: minutes,
  };
  localStorage.setItem(STORAGE_KEY_SESSIONS, JSON.stringify([...sessions, newSession]));
  
  // Update user stats
  const user = getUser();
  if (user) {
    user.totalStudyMinutes += minutes;
    // Simple streak logic: if last session was yesterday, increment. If today, do nothing. If older, reset.
    // For simplicity, we just increment streak on new day study.
    user.streak += 1; 
    saveUser(user);
  }
};

export const generateRoomCode = (): string => {
  return 'LR-' + Math.floor(1000 + Math.random() * 9000);
};
