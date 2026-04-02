import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, ChevronRight, CheckCircle, Lock, Circle, 
  BookOpen, Target, FileText, MessageSquare, Phone, 
  Send, Eye, Check, Clock
} from 'lucide-react';
import { courseDays, type DayContent } from '../data/courseData';
import { useAuthStore } from '../store/authStore';
import { useProgressStore, type LessonStatus } from '../store/progressStore';
import { useAdminStore } from '../store/adminStore';
import { useAchievementsStore, achievements } from '../store/achievementsStore';
import GlitchText from '../components/GlitchText';
import FormattedText from '../components/FormattedText';

const typeIcons = {
  text: FileText,
  quote: MessageSquare,
  exercise: Target,
  list: BookOpen,
  script: Phone,
};

const typeLabels = {
  text: 'Теория',
  quote: 'Важно',
  exercise: 'Практика',
  list: 'Список',
  script: 'Скрипт',
};

const statusConfig: Record<LessonStatus, { icon: typeof CheckCircle; color: string; label: string }> = {
  not_started: { icon: Circle, color: 'text-gray-600', label: 'Не начат' },
  in_progress: { icon: Eye, color: 'text-yellow-500', label: 'В процессе' },
  submitted: { icon: Clock, color: 'text-blue-500', label: 'На проверке' },
  approved: { icon: CheckCircle, color: 'text-green-500', label: 'Завершён' },
};

export default function Courses() {
  const [selectedDay, setSelectedDay] = useState<DayContent | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [answer, setAnswer] = useState('');
  const [showAchievement, setShowAchievement] = useState<typeof achievements[0] | null>(null);
  
  const { user, isAuthenticated } = useAuthStore();
  const progressStore = useProgressStore();
  const adminStore = useAdminStore();
  const achievementsStore = useAchievementsStore();

  // Initialize user data on mount
  useEffect(() => {
    if (user) {
      progressStore.initUserProgress(user.id);
      achievementsStore.initUserAchievements(user.id);
    }
  }, [user]);

  const handleDayClick = (day: DayContent) => {
    if (!user) {
      // Need to login first
      return;
    }

    const isAvailable = progressStore.isLessonAvailable(user.id, day.id);
    if (isAvailable || day.id <= 7) { // Allow first 7 lessons
      setSelectedDay(day);
      setActiveSection(day.sections[0]?.id || null);
      
      // Start lesson if not started
      const status = progressStore.getLessonStatus(user.id, day.id);
      if (status === 'not_started') {
        progressStore.startLesson(user.id, day.id);
      }
    }
  };

  const handleBack = () => {
    setSelectedDay(null);
    setActiveSection(null);
    setAnswer('');
  };

  const handleSubmit = () => {
    if (!user || !selectedDay || !answer.trim()) return;
    
    progressStore.submitLesson(user.id, selectedDay.id, answer);
    
    // Add to admin submissions
    adminStore.addSubmission({
      userId: user.id,
      userName: user.name,
      lessonId: selectedDay.id,
      lessonTitle: selectedDay.title,
      answer: answer.trim(),
    });
    
    setAnswer('');
  };

  const getLessonStatus = (lessonId: number): LessonStatus => {
    if (!user) return 'not_started';
    return progressStore.getLessonStatus(user.id, lessonId);
  };

  const isLessonAvailable = (lessonId: number): boolean => {
    if (!user) return lessonId === 1;
    return progressStore.isLessonAvailable(user.id, lessonId);
  };

  const getProgressStats = () => {
    if (!user) return { approved: 0, total: 18, percentage: 0 };
    const approved = progressStore.getApprovedCount(user.id);
    return {
      approved,
      total: 18,
      percentage: Math.round((approved / 18) * 100),
    };
  };

  // Day detail view
  if (selectedDay) {
    const status = user ? progressStore.getLessonStatus(user.id, selectedDay.id) : 'not_started';
    const StatusIcon = statusConfig[status].icon;
    const canSubmit = status === 'in_progress' && answer.trim().length > 0;
    const isSubmitted = status === 'submitted' || status === 'approved';

    return (
      <div className="min-h-screen bg-black pt-16">
        {/* Header */}
        <div className="sticky top-16 z-30 bg-black/95 backdrop-blur-md border-b border-[#262626]">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={handleBack}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
              >
                <ChevronLeft size={20} />
                <span>Назад к курсам</span>
              </button>
              <div className="flex items-center gap-3">
                <StatusIcon className={`w-6 h-6 ${statusConfig[status].color}`} />
                <span className="text-white font-medium hidden sm:block" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  {selectedDay.title}
                </span>
                <span className={`text-xs px-2 py-1 rounded-full border ${statusConfig[status].color} border-current`}>
                  {statusConfig[status].label}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar with sections */}
            <div className="lg:col-span-1">
              <div className="sticky top-36 space-y-2">
                <h3 className="text-gray-500 text-sm uppercase tracking-widest mb-4">Содержание</h3>
                {selectedDay.sections.map((section, index) => {
                  const Icon = typeIcons[section.type];
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full text-left p-3 rounded-lg transition-all ${
                        activeSection === section.id
                          ? 'bg-red-600/20 border border-red-600/50'
                          : 'bg-[#1A1A1A] border border-transparent hover:border-[#363636]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-gray-500 text-xs mt-1">{String(index + 1).padStart(2, '0')}</span>
                        <div className="min-w-0 flex-1">
                          <p className={`text-sm font-medium truncate ${activeSection === section.id ? 'text-white' : 'text-gray-300'}`}>
                            {section.title}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Icon size={12} className="text-gray-500" />
                            <span className="text-xs text-gray-500">{typeLabels[section.type]}</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}

                {/* Lesson submission status */}
                <div className="mt-8 p-4 rounded-lg bg-[#1A1A1A] border border-[#262626]">
                  <h4 className="text-gray-500 text-xs uppercase tracking-widest mb-3">Статус урока</h4>
                  <div className="flex items-center gap-3">
                    <StatusIcon className={`w-5 h-5 ${statusConfig[status].color}`} />
                    <span className={`text-sm ${statusConfig[status].color}`}>
                      {statusConfig[status].label}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-3">
              <AnimatePresence mode="wait">
                {selectedDay.sections.map((section) => {
                  if (section.id !== activeSection) return null;
                  
                  const isLastSection = selectedDay.sections.findIndex(s => s.id === activeSection) === selectedDay.sections.length - 1;
                  
                  return (
                    <motion.div
                      key={section.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      {/* Section header */}
                      <div className="border-b border-[#262626] pb-4">
                        <div className="flex items-center gap-3 mb-3">
                          {(() => {
                            const Icon = typeIcons[section.type];
                            return <Icon className="w-5 h-5 text-red-500" />;
                          })()}
                          <span className="text-red-500 text-xs uppercase tracking-widest">
                            {typeLabels[section.type]}
                          </span>
                        </div>
                        <h1 className="text-xl md:text-2xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                          {section.title}
                        </h1>
                      </div>

                      {/* Section content */}
                      <div className="prose prose-invert max-w-none">
                        {section.type === 'quote' ? (
                          <blockquote className="border-l-4 border-red-600 pl-6 py-4 bg-red-600/5 rounded-r-lg">
                            <FormattedText 
                              content={section.content}
                              className="text-lg text-gray-300 leading-relaxed"
                            />
                          </blockquote>
                        ) : section.type === 'script' ? (
                          <div className="bg-[#0D0D0D] border border-[#262626] rounded-lg p-4 md:p-6 overflow-x-auto">
                            <FormattedText 
                              content={section.content}
                              className="text-gray-300 leading-relaxed font-mono text-sm"
                            />
                          </div>
                        ) : section.type === 'exercise' ? (
                          <div className="bg-yellow-600/5 border border-yellow-600/30 rounded-lg p-4 md:p-6">
                            <div className="flex items-center gap-2 mb-4">
                              <Target className="w-5 h-5 text-yellow-500" />
                              <span className="text-yellow-500 text-sm uppercase tracking-widest">Упражнение</span>
                            </div>
                            <FormattedText 
                              content={section.content}
                              className="text-gray-300 leading-relaxed"
                            />
                          </div>
                        ) : section.type === 'list' ? (
                          <div className="space-y-4">
                            {section.content.split('\n\n').map((item, idx) => (
                              <div key={idx} className="flex gap-4">
                                <div className="w-8 h-8 bg-red-600/20 rounded flex items-center justify-center flex-shrink-0">
                                  <span className="text-red-500 text-sm font-bold">{idx + 1}</span>
                                </div>
                                <div className="text-gray-300 leading-relaxed min-w-0 flex-1">
                                  <FormattedText content={item} />
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-gray-300 leading-relaxed space-y-4">
                            <FormattedText content={section.content} />
                          </div>
                        )}
                      </div>

                      {/* Navigation buttons */}
                      <div className="flex justify-between pt-8 border-t border-[#262626]">
                        <button
                          onClick={() => {
                            const currentIndex = selectedDay.sections.findIndex(s => s.id === activeSection);
                            if (currentIndex > 0) {
                              setActiveSection(selectedDay.sections[currentIndex - 1].id);
                            }
                          }}
                          disabled={selectedDay.sections.findIndex(s => s.id === activeSection) === 0}
                          className="flex items-center gap-2 text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                        >
                          <ChevronLeft size={18} />
                          <span>Предыдущий</span>
                        </button>
                        <button
                          onClick={() => {
                            const currentIndex = selectedDay.sections.findIndex(s => s.id === activeSection);
                            if (currentIndex < selectedDay.sections.length - 1) {
                              setActiveSection(selectedDay.sections[currentIndex + 1].id);
                            }
                          }}
                          disabled={!isLastSection}
                          className="flex items-center gap-2 text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                        >
                          <span>Следующий</span>
                          <ChevronRight size={18} />
                        </button>
                      </div>

                      {/* Submit section - only on last section */}
                      {isLastSection && (
                        <div className="mt-8 pt-8 border-t border-[#262626]">
                          {!isAuthenticated ? (
                            <div className="bg-[#1A1A1A] border border-[#262626] rounded-lg p-6 text-center">
                              <Lock className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                              <p className="text-gray-400 mb-4">Войдите, чтобы отправить задание</p>
                            </div>
                          ) : status === 'approved' ? (
                            <div className="bg-green-600/10 border border-green-600/50 rounded-lg p-6 text-center">
                              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                              <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                                Урок завершён!
                              </h3>
                              <p className="text-gray-400">Задание проверено и принято</p>
                            </div>
                          ) : status === 'submitted' ? (
                            <div className="bg-blue-600/10 border border-blue-600/50 rounded-lg p-6 text-center">
                              <Clock className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                              <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                                Задание отправлено
                              </h3>
                              <p className="text-gray-400">Ожидайте проверки администратора</p>
                            </div>
                          ) : (
                            <div className="space-y-4">
                              <h3 className="text-lg font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                                Отправить задание
                              </h3>
                              <textarea
                                value={answer}
                                onChange={(e) => setAnswer(e.target.value)}
                                placeholder="Введите ваш ответ здесь..."
                                className="arasaka-input w-full h-40 resize-none"
                                disabled={isSubmitted}
                              />
                              <button
                                onClick={handleSubmit}
                                disabled={!canSubmit}
                                className="arasaka-btn w-full disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                <Send size={18} className="inline mr-2" />
                                Отправить на проверку
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Course list view
  const stats = getProgressStats();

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
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <GlitchText text="18 ДНЕЙ ПРОДАЖ" intensity="medium" />
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base px-4">
              Полный курс от новичка до профессионала. Каждый день — новый навык, новая техника, новый уровень.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Progress bar */}
      {isAuthenticated && (
        <section className="py-6 bg-black border-b border-[#262626]">
          <div className="max-w-4xl mx-auto px-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">Ваш прогресс</span>
              <span className="text-red-500 text-sm font-medium">{stats.percentage}%</span>
            </div>
            <div className="progress-bar">
              <motion.div
                className="progress-bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${stats.percentage}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-500">
              <span>{stats.approved} из {stats.total} уроков</span>
              <span>{achievementsStore.getUnlockedCount(user?.id || '')} достижений</span>
            </div>
          </div>
        </section>
      )}

      {/* Days Grid */}
      <section className="py-8 md:py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {courseDays.map((day, index) => {
              const status = getLessonStatus(day.id);
              const isAvailable = isLessonAvailable(day.id);
              const StatusIcon = statusConfig[status].icon;
              
              return (
                <motion.div
                  key={day.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleDayClick(day)}
                  className={`relative group ${!isAvailable && day.id > 7 ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <div className={`arasaka-card h-full ${!isAvailable && day.id > 7 ? 'opacity-60' : ''}`}>
                    {/* Day number badge */}
                    <div className="absolute -top-3 -left-3 w-10 h-10 md:w-12 md:h-12 bg-red-600 rounded-lg flex items-center justify-center shadow-lg shadow-red-600/30">
                      <span className="text-white font-bold text-base md:text-lg" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                        {String(day.id).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Status indicator */}
                    <div className="absolute top-4 right-4">
                      <StatusIcon className={`w-5 h-5 md:w-6 md:h-6 ${statusConfig[status].color}`} />
                    </div>

                    <div className="pt-6 md:pt-8">
                      {/* Title */}
                      <h3 className="text-lg md:text-xl font-bold text-white mb-2 pr-8" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                        {day.title}
                      </h3>
                      
                      {day.subtitle && (
                        <p className="text-red-500 text-sm mb-4">{day.subtitle}</p>
                      )}

                      {/* Sections count */}
                      <div className="flex flex-wrap items-center gap-3 md:gap-4 text-gray-500 text-xs md:text-sm">
                        <div className="flex items-center gap-1.5">
                          <BookOpen size={14} />
                          <span>{day.sections.length} разделов</span>
                        </div>
                        {day.assignments && (
                          <div className="flex items-center gap-1.5">
                            <Target size={14} />
                            <span>{day.assignments.length} заданий</span>
                          </div>
                        )}
                      </div>

                      {/* Status label */}
                      <div className="mt-4">
                        <span className={`text-xs px-2 py-1 rounded-full border ${statusConfig[status].color} border-current`}>
                          {statusConfig[status].label}
                        </span>
                      </div>

                      {/* Locked overlay */}
                      {!isAvailable && day.id > 7 && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-lg">
                          <div className="text-center">
                            <Lock className="w-6 h-6 md:w-8 md:h-8 text-gray-600 mx-auto mb-2" />
                            <span className="text-gray-500 text-xs md:text-sm">Завершите предыдущий урок</span>
                          </div>
                        </div>
                      )}

                      {/* Coming soon overlay for lessons 8+ */}
                      {day.id > 7 && day.sections[0]?.id === 'coming-soon' && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-lg">
                          <div className="text-center">
                            <Clock className="w-6 h-6 md:w-8 md:h-8 text-gray-600 mx-auto mb-2" />
                            <span className="text-gray-500 text-xs md:text-sm">В разработке</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Hover effect */}
                  {(isAvailable || day.id <= 7) && day.sections[0]?.id !== 'coming-soon' && (
                    <div className="absolute inset-0 border-2 border-red-600 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Achievement notification */}
      <AnimatePresence>
        {showAchievement && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-8 right-8 z-50 bg-[#1A1A1A] border border-yellow-600/50 rounded-lg p-6 shadow-2xl max-w-sm"
          >
            <div className="flex items-start gap-4">
              <div className="text-4xl">{showAchievement.icon}</div>
              <div>
                <h4 className="text-yellow-500 font-bold mb-1" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  Достижение разблокировано!
                </h4>
                <h5 className="text-white font-medium">{showAchievement.title}</h5>
                <p className="text-gray-400 text-sm">{showAchievement.description}</p>
              </div>
            </div>
            <button
              onClick={() => setShowAchievement(null)}
              className="absolute top-2 right-2 text-gray-500 hover:text-white"
            >
              <Check size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
