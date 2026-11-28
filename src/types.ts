export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  parentPhone: string;
  studentPhone?: string;
  avatar: string;
  character: string;
  aiExperience: 'beginner' | 'intermediate' | 'advanced';
  xp: number;
  gems: number;
  streak: number;
  completedLessons: string[];
  completedQuizzes: string[];
  completedChallenges: string[];
  unlockedChapters: number[];
  purchasedChapters: number[];
  isParentView?: boolean;
}

export interface Lesson {
  id: string;
  chapterId: number;
  title: string;
  duration: string;
  videoUrl: string;
  summary: string;
  xpReward: number;
}

export interface Chapter {
  id: number;
  title: string;
  description: string;
  badge: string;
  isFree: boolean;
  price: number;
  lessons: Lesson[];
  image: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  chapterId: number;
  title: string;
  questions: QuizQuestion[];
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  xp: number;
  difficulty: 'آسان' | 'متوسط' | 'پیشرفته';
  category: string;
  completed: boolean;
}

export interface LeaderboardUser {
  id: string;
  name: string;
  avatar: string;
  xp: number;
  rank: number;
  isCurrentUser?: boolean;
}
