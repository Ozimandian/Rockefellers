import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface UserWithPassword {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: string;
}

export interface Submission {
  id: string;
  userId: string;
  userName: string;
  lessonId: number;
  lessonTitle: string;
  answer: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  adminComment?: string;
}

interface AdminState {
  isAdmin: boolean;
  users: UserWithPassword[];
  submissions: Submission[];
  login: (login: string, password: string) => boolean;
  logout: () => void;
  createUser: (name: string, email: string, password: string) => UserWithPassword | null;
  deleteUser: (userId: string) => void;
  getAllUsers: () => UserWithPassword[];
  getUserProgress: (userId: string) => { approved: number; total: number };
  addSubmission: (submission: Omit<Submission, 'id' | 'submittedAt' | 'status'>) => void;
  approveSubmission: (submissionId: string, comment?: string) => void;
  rejectSubmission: (submissionId: string, comment?: string) => void;
  getPendingSubmissions: () => Submission[];
  getUserSubmissions: (userId: string) => Submission[];
}

const ADMIN_LOGIN = 'admin';
const ADMIN_PASSWORD = 'makarov';

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      isAdmin: false,
      users: [],
      submissions: [],

      login: (login: string, password: string) => {
        if (login === ADMIN_LOGIN && password === ADMIN_PASSWORD) {
          set({ isAdmin: true });
          return true;
        }
        return false;
      },

      logout: () => {
        set({ isAdmin: false });
      },

      createUser: (name: string, email: string, password: string) => {
        const users = get().users;
        
        // Check if email already exists
        if (users.some(u => u.email === email)) {
          return null;
        }

        const newUser: UserWithPassword = {
          id: Date.now().toString(),
          name,
          email,
          password,
          createdAt: new Date().toISOString(),
        };

        set({ users: [...users, newUser] });
        
        // Initialize progress for new user
        const userProgress = JSON.parse(localStorage.getItem('userProgress') || '{}');
        userProgress[newUser.id] = Array.from({ length: 18 }, (_, i) => ({
          lessonId: i + 1,
          status: 'not_started',
          answer: '',
          submittedAt: null,
        }));
        localStorage.setItem('userProgress', JSON.stringify(userProgress));

        return newUser;
      },

      deleteUser: (userId: string) => {
        set({ users: get().users.filter(u => u.id !== userId) });
        // Also delete user progress
        const userProgress = JSON.parse(localStorage.getItem('userProgress') || '{}');
        delete userProgress[userId];
        localStorage.setItem('userProgress', JSON.stringify(userProgress));
      },

      getAllUsers: () => {
        return get().users;
      },

      getUserProgress: (userId: string) => {
        const userProgress = JSON.parse(localStorage.getItem('userProgress') || '{}');
        const progress = userProgress[userId] || [];
        const approved = progress.filter((p: any) => p.status === 'approved').length;
        return { approved, total: 18 };
      },

      addSubmission: (submissionData) => {
        const newSubmission: Submission = {
          ...submissionData,
          id: Date.now().toString(),
          submittedAt: new Date().toISOString(),
          status: 'pending',
        };
        set({ submissions: [...get().submissions, newSubmission] });
      },

      approveSubmission: (submissionId: string, comment?: string) => {
        set({
          submissions: get().submissions.map(s =>
            s.id === submissionId
              ? { ...s, status: 'approved', adminComment: comment }
              : s
          ),
        });
      },

      rejectSubmission: (submissionId: string, comment?: string) => {
        set({
          submissions: get().submissions.map(s =>
            s.id === submissionId
              ? { ...s, status: 'rejected', adminComment: comment }
              : s
          ),
        });
      },

      getPendingSubmissions: () => {
        return get().submissions.filter(s => s.status === 'pending');
      },

      getUserSubmissions: (userId: string) => {
        return get().submissions.filter(s => s.userId === userId);
      },
    }),
    {
      name: 'admin-storage',
    }
  )
);
