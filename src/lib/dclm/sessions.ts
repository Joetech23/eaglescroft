import all from './sessions.json';

export type Line = 'adult' | 'campus';
export interface Session { id: string; line: Line; day: string; time: string; name: string; topic: string; text: string }
export const SESSIONS = all as Session[];
export const DAYS = [
  { day: 'Thursday', short: 'Thu', date: 24 },
  { day: 'Friday', short: 'Fri', date: 25 },
  { day: 'Saturday', short: 'Sat', date: 26 },
  { day: 'Sunday', short: 'Sun', date: 27 },
  { day: 'Monday', short: 'Mon', date: 28 },
];
