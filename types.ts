export enum CALevel {
  FOUNDATION = 'Foundation',
  INTERMEDIATE = 'Intermediate',
  FINAL = 'Final',
}

export interface User {
  id: string;
  firstName: string;
  email: string;
  level: CALevel;
  streak: number;
  totalStudyMinutes: number;
  joinDate: string;
}

export interface StudySession {
  id: string;
  date: string;
  durationMinutes: number;
}

export interface RoomConfig {
  id: string;
  type: 'PUBLIC' | 'PRIVATE';
  level?: CALevel;
  name?: string;
  code?: string;
  participants: number;
  maxParticipants: number;
}

export enum RoomStatus {
  IDLE = 'IDLE',
  CONNECTING = 'CONNECTING',
  CONNECTED = 'CONNECTED',
  FULL = 'FULL',
  ERROR = 'ERROR'
}
