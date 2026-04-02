import { motion } from 'framer-motion';
import { Award, Lock, CheckCircle } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useAchievementsStore, achievements } from '../store/achievementsStore';
import { useProgressStore } from '../store/progressStore';
import GlitchText from '../components/GlitchText';

interface AchievementsProps {
  onPageChange: (page: string) => void;
}

export default function Achievements({ onPageChange }: AchievementsProps) {
  const { user, isAuthenticated } = useAuthStore();
  const achievementsStore = useAchievementsStore();
  const progressStore = useProgressStore();

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-black pt-16 flex items-center justify-center">
        <div className="text-center">
          <Lock className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Требуется авторизация
          </h2>
          <p className="text-gray-400 mb-6">Войдите, чтобы увидеть свои достижения</p>
          <button onClick={() => onPageChange('home')} className="arasaka-btn">
            На главную
          </button>
        </div>
      </div>
    );
  }

  const userAchievements = achievementsStore.getUserAchievements(user.id);
  const unlockedCount = achievementsStore.getUnlockedCount(user.id);
  progressStore.getProgressPercentage(user.id);

  return (
    <div className="min-h-screen bg-black pt-16">
      {/* Header */}
      <section className="relative py-12 md:py-16 bg-[#0A0A0A] border-b border-[#262626]">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-600/20 border border-yellow-600/50 rounded-full mb-6">
              <Award className="w-4 h-4 text-yellow-500" />
              <span className="text-yellow-400 text-sm tracking-widest uppercase">Награды</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <GlitchText text="ДОСТИЖЕНИЯ" intensity="medium" />
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base px-4">
              Завершай уроки, получай достижения и становись легендой продаж
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 bg-black border-b border-[#262626]">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-3 gap-4 md:gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-yellow-500" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                {unlockedCount}
              </div>
              <div className="text-gray-500 text-xs md:text-sm mt-1">Получено</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                {achievements.length}
              </div>
              <div className="text-gray-500 text-xs md:text-sm mt-1">Всего</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-red-500" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                {Math.round((unlockedCount / achievements.length) * 100)}%
              </div>
              <div className="text-gray-500 text-xs md:text-sm mt-1">Прогресс</div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-6">
            <div className="progress-bar">
              <motion.div
                className="progress-bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${(unlockedCount / achievements.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Grid */}
      <section className="py-8 md:py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {userAchievements.map((achievement, index) => {
              const isUnlocked = achievement.unlockedAt !== null;
              
              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`relative p-4 md:p-6 rounded-lg border transition-all ${
                    isUnlocked
                      ? 'bg-yellow-600/10 border-yellow-600/50'
                      : 'bg-[#1A1A1A] border-[#262626] opacity-60'
                  }`}
                >
                  {/* Icon */}
                  <div className="text-4xl md:text-5xl mb-4">{achievement.icon}</div>

                  {/* Status badge */}
                  <div className="absolute top-4 right-4">
                    {isUnlocked ? (
                      <CheckCircle className="w-5 h-5 md:w-6 md:h-6 text-yellow-500" />
                    ) : (
                      <Lock className="w-5 h-5 md:w-6 md:h-6 text-gray-600" />
                    )}
                  </div>

                  {/* Content */}
                  <h3 className={`text-lg md:text-xl font-bold mb-2 ${isUnlocked ? 'text-white' : 'text-gray-500'}`} style={{ fontFamily: 'Orbitron, sans-serif' }}>
                    {achievement.title}
                  </h3>
                  <p className={`text-sm ${isUnlocked ? 'text-gray-300' : 'text-gray-600'}`}>
                    {achievement.description}
                  </p>

                  {/* Lesson number */}
                  <div className="mt-4 pt-4 border-t border-current border-opacity-20">
                    <span className={`text-xs ${isUnlocked ? 'text-yellow-500' : 'text-gray-600'}`}>
                      Урок {achievement.lessonId}
                    </span>
                    {isUnlocked && achievement.unlockedAt && (
                      <span className="text-xs text-gray-500 ml-2">
                        • {new Date(achievement.unlockedAt).toLocaleDateString('ru-RU')}
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-12 md:py-20 bg-[#0A0A0A] border-t border-[#262626]">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="text-5xl md:text-6xl text-yellow-600/30 mb-4 md:mb-6">"</div>
            <blockquote className="text-lg md:text-xl text-white font-light mb-4 md:mb-6 leading-relaxed px-4">
              Каждое достижение — это шаг к мастерству. Не останавливайся на достигнутом.
            </blockquote>
            <cite className="text-gray-500 not-italic text-sm">
              — Rockefellers Academy
            </cite>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
