import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Achievement {
  id: string;
  lessonId: number;
  title: string;
  description: string;
  icon: string;
  unlockedAt: string | null;
}

interface AchievementsState {
  userAchievements: Record<string, Achievement[]>; // userId -> achievements
  initUserAchievements: (userId: string) => void;
  unlockAchievement: (userId: string, lessonId: number) => Achievement | null;
  getUserAchievements: (userId: string) => Achievement[];
  getUnlockedCount: (userId: string) => number;
  hasAchievement: (userId: string, lessonId: number) => boolean;
}

export const achievements: Omit<Achievement, 'unlockedAt'>[] = [
  {
    id: 'first-step',
    lessonId: 1,
    title: 'Первый шаг в бездну',
    description: 'Ты сделал первый шаг. Теперь назад пути нет.',
    icon: '🚀',
  },
  {
    id: 'money-master',
    lessonId: 2,
    title: 'Финансовый гуру',
    description: 'Шесть кувшинов — шесть путей к богатству.',
    icon: '💰',
  },
  {
    id: 'style-icon',
    lessonId: 3,
    title: 'Икона стиля',
    description: 'Теперь ты выглядишь как тот, кто продаёт.',
    icon: '👔',
  },
  {
    id: 'lpr-hunter',
    lessonId: 4,
    title: 'Охотник на ЛПР',
    description: 'Ты знаешь, как достать любого decision maker.',
    icon: '🎯',
  },
  {
    id: 'coming-soon-5',
    lessonId: 5,
    title: 'Мастер ожидания',
    description: 'Терпение — тоже навык. Продолжение следует...',
    icon: '⏳',
  },
  {
    id: 'abc-master',
    lessonId: 6,
    title: 'Алфавит власти',
    description: 'A, B, C — и никакой путаницы в клиентах.',
    icon: '🔤',
  },
  {
    id: 'tech-wizard',
    lessonId: 7,
    title: 'Техно-маг',
    description: 'Оптика, кабели, разъёмы — ты знаешь всё.',
    icon: '⚡',
  },
  {
    id: 'coming-soon-8',
    lessonId: 8,
    title: 'Строитель мостов',
    description: 'Мосты в будущее строятся терпением.',
    icon: '🌉',
  },
  {
    id: 'coming-soon-9',
    lessonId: 9,
    title: 'Покоритель вершин',
    description: 'Вершина близка, но пока недоступна.',
    icon: '🏔️',
  },
  {
    id: 'coming-soon-10',
    lessonId: 10,
    title: 'Хранитель секретов',
    description: 'Секреты мастерства ещё скрыты.',
    icon: '🔐',
  },
  {
    id: 'coming-soon-11',
    lessonId: 11,
    title: 'Путник во времени',
    description: 'Время — твой союзник. Жди.',
    icon: '⏰',
  },
  {
    id: 'coming-soon-12',
    lessonId: 12,
    title: 'Искатель истины',
    description: 'Истина где-то рядом, но пока недоступна.',
    icon: '🔍',
  },
  {
    id: 'coming-soon-13',
    lessonId: 13,
    title: 'Теневой брокер',
    description: 'Тени скрывают следующий уровень.',
    icon: '🌑',
  },
  {
    id: 'coming-soon-14',
    lessonId: 14,
    title: 'Кибер-рыцарь',
    description: 'Твой доспех — знания, меч — слово.',
    icon: '⚔️',
  },
  {
    id: 'coming-soon-15',
    lessonId: 15,
    title: 'Нейро-линкер',
    description: 'Связь с источником ещё не установлена.',
    icon: '🧠',
  },
  {
    id: 'coming-soon-16',
    lessonId: 16,
    title: 'Корпоративный шпион',
    description: 'Секреты корпораций ещё скрыты.',
    icon: '🕵️',
  },
  {
    id: 'coming-soon-17',
    lessonId: 17,
    title: 'Архитектор реальности',
    description: 'Реальность ещё не готова к изменениям.',
    icon: '🏗️',
  },
  {
    id: 'legend',
    lessonId: 18,
    title: 'Легенда продаж',
    description: 'Ты прошёл весь путь. Теперь ты — легенда.',
    icon: '👑',
  },
];

export const useAchievementsStore = create<AchievementsState>()(
  persist(
    (set, get) => ({
      userAchievements: {},

      initUserAchievements: (userId: string) => {
        const currentAchievements = get().userAchievements;
        if (!currentAchievements[userId]) {
          currentAchievements[userId] = achievements.map(a => ({
            ...a,
            unlockedAt: null,
          }));
          set({ userAchievements: { ...currentAchievements } });
        }
      },

      unlockAchievement: (userId: string, lessonId: number) => {
        const userAchievements = get().userAchievements[userId];
        if (!userAchievements) return null;

        const achievementIndex = userAchievements.findIndex(a => a.lessonId === lessonId);
        if (achievementIndex === -1) return null;

        if (userAchievements[achievementIndex].unlockedAt) {
          return null; // Already unlocked
        }

        const unlockedAchievement = {
          ...userAchievements[achievementIndex],
          unlockedAt: new Date().toISOString(),
        };

        set(state => ({
          userAchievements: {
            ...state.userAchievements,
            [userId]: userAchievements.map((a, i) =>
              i === achievementIndex ? unlockedAchievement : a
            ),
          },
        }));

        return unlockedAchievement;
      },

      getUserAchievements: (userId: string) => {
        return get().userAchievements[userId] || [];
      },

      getUnlockedCount: (userId: string) => {
        const userAchievements = get().userAchievements[userId] || [];
        return userAchievements.filter(a => a.unlockedAt !== null).length;
      },

      hasAchievement: (userId: string, lessonId: number) => {
        const userAchievements = get().userAchievements[userId] || [];
        const achievement = userAchievements.find(a => a.lessonId === lessonId);
        return achievement?.unlockedAt !== null;
      },
    }),
    {
      name: 'achievements-storage',
    }
  )
);
