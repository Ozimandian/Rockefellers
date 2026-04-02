import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type LessonStatus = 'not_started' | 'in_progress' | 'submitted' | 'approved';

export interface LessonProgress {
  lessonId: number;
  status: LessonStatus;
  answer: string;
  submittedAt: string | null;
  approvedAt: string | null;
}

interface ProgressState {
  progress: Record<string, LessonProgress[]>; // userId -> progress array
  initUserProgress: (userId: string) => void;
  getUserProgress: (userId: string) => LessonProgress[];
  getLessonStatus: (userId: string, lessonId: number) => LessonStatus;
  startLesson: (userId: string, lessonId: number) => void;
  submitLesson: (userId: string, lessonId: number, answer: string) => void;
  approveLesson: (userId: string, lessonId: number) => void;
  rejectLesson: (userId: string, lessonId: number) => void;
  getApprovedCount: (userId: string) => number;
  isLessonAvailable: (userId: string, lessonId: number) => boolean;
  getProgressPercentage: (userId: string) => number;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      progress: {},

      initUserProgress: (userId: string) => {
        const currentProgress = get().progress;
        if (!currentProgress[userId]) {
          currentProgress[userId] = Array.from({ length: 18 }, (_, i) => ({
            lessonId: i + 1,
            status: 'not_started',
            answer: '',
            submittedAt: null,
            approvedAt: null,
          }));
          set({ progress: { ...currentProgress } });
        }
      },

      getUserProgress: (userId: string) => {
        return get().progress[userId] || [];
      },

      getLessonStatus: (userId: string, lessonId: number) => {
        const userProgress = get().progress[userId];
        if (!userProgress) return 'not_started';
        const lesson = userProgress.find(p => p.lessonId === lessonId);
        return lesson?.status || 'not_started';
      },

      startLesson: (userId: string, lessonId: number) => {
        set(state => {
          const userProgress = state.progress[userId] || [];
          const lessonIndex = userProgress.findIndex(p => p.lessonId === lessonId);
          
          if (lessonIndex >= 0 && userProgress[lessonIndex].status === 'not_started') {
            userProgress[lessonIndex].status = 'in_progress';
          }
          
          return {
            progress: {
              ...state.progress,
              [userId]: [...userProgress],
            },
          };
        });
      },

      submitLesson: (userId: string, lessonId: number, answer: string) => {
        set(state => {
          const userProgress = state.progress[userId] || [];
          const lessonIndex = userProgress.findIndex(p => p.lessonId === lessonId);
          
          if (lessonIndex >= 0) {
            userProgress[lessonIndex].status = 'submitted';
            userProgress[lessonIndex].answer = answer;
            userProgress[lessonIndex].submittedAt = new Date().toISOString();
          }
          
          return {
            progress: {
              ...state.progress,
              [userId]: [...userProgress],
            },
          };
        });
      },

      approveLesson: (userId: string, lessonId: number) => {
        set(state => {
          const userProgress = state.progress[userId] || [];
          const lessonIndex = userProgress.findIndex(p => p.lessonId === lessonId);
          
          if (lessonIndex >= 0) {
            userProgress[lessonIndex].status = 'approved';
            userProgress[lessonIndex].approvedAt = new Date().toISOString();
          }
          
          return {
            progress: {
              ...state.progress,
              [userId]: [...userProgress],
            },
          };
        });
      },

      rejectLesson: (userId: string, lessonId: number) => {
        set(state => {
          const userProgress = state.progress[userId] || [];
          const lessonIndex = userProgress.findIndex(p => p.lessonId === lessonId);
          
          if (lessonIndex >= 0) {
            userProgress[lessonIndex].status = 'not_started';
            userProgress[lessonIndex].answer = '';
            userProgress[lessonIndex].submittedAt = null;
          }
          
          return {
            progress: {
              ...state.progress,
              [userId]: [...userProgress],
            },
          };
        });
      },

      getApprovedCount: (userId: string) => {
        const userProgress = get().progress[userId] || [];
        return userProgress.filter(p => p.status === 'approved').length;
      },

      isLessonAvailable: (userId: string, lessonId: number) => {
        // Lesson 1 is always available
        if (lessonId === 1) return true;
        
        // Other lessons require previous lesson to be approved
        const prevLessonStatus = get().getLessonStatus(userId, lessonId - 1);
        return prevLessonStatus === 'approved';
      },

      getProgressPercentage: (userId: string) => {
        const approved = get().getApprovedCount(userId);
        return Math.round((approved / 18) * 100);
      },
    }),
    {
      name: 'progress-storage',
    }
  )
);
