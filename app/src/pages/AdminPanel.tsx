import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, UserPlus, CheckSquare, LogOut, 
  Trash2, Check, X, MessageSquare,
  ChevronDown, ChevronUp
} from 'lucide-react';
import { useAdminStore } from '../store/adminStore';
import { useProgressStore } from '../store/progressStore';
import { useAchievementsStore } from '../store/achievementsStore';
import GlitchText from '../components/GlitchText';

interface AdminPanelProps {
  onLogout: () => void;
}

export default function AdminPanel({ onLogout }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'create' | 'users' | 'submissions'>('create');
  const adminStore = useAdminStore();
  const progressStore = useProgressStore();
  const achievementsStore = useAchievementsStore();

  // Create user form state
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '' });
  const [createMessage, setCreateMessage] = useState('');

  // Submissions state
  const [expandedSubmission, setExpandedSubmission] = useState<string | null>(null);
  const [adminComment, setAdminComment] = useState('');

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    const result = adminStore.createUser(newUser.name, newUser.email, newUser.password);
    
    if (result) {
      // Initialize achievements for new user
      achievementsStore.initUserAchievements(result.id);
      
      setCreateMessage('Пользователь успешно создан!');
      setNewUser({ name: '', email: '', password: '' });
      setTimeout(() => setCreateMessage(''), 3000);
    } else {
      setCreateMessage('Ошибка: пользователь с таким email уже существует');
    }
  };

  const handleApprove = (submissionId: string, userId: string, lessonId: number) => {
    adminStore.approveSubmission(submissionId, adminComment);
    progressStore.approveLesson(userId, lessonId);
    
    // Unlock achievement
    achievementsStore.unlockAchievement(userId, lessonId);
    
    setAdminComment('');
    setExpandedSubmission(null);
  };

  const handleReject = (submissionId: string, userId: string, lessonId: number) => {
    adminStore.rejectSubmission(submissionId, adminComment);
    progressStore.rejectLesson(userId, lessonId);
    setAdminComment('');
    setExpandedSubmission(null);
  };

  const users = adminStore.getAllUsers();
  const pendingSubmissions = adminStore.getPendingSubmissions();

  return (
    <div className="min-h-screen bg-black pt-16">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-black/90 backdrop-blur-md border-b border-red-600/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-600 flex items-center justify-center rounded-sm">
                <span className="text-white font-black text-xl" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  A
                </span>
              </div>
              <div>
                <GlitchText
                  text="ADMIN PANEL"
                  className="text-white font-bold tracking-wider text-sm"
                  as="span"
                  intensity="low"
                />
                <p className="text-red-600 text-xs tracking-[0.2em] uppercase">Rockefellers Academy</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <LogOut size={18} />
              <span>Выйти</span>
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="bg-[#0A0A0A] border-b border-[#262626]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1">
            {[
              { id: 'create', label: 'Создать пользователя', icon: UserPlus },
              { id: 'users', label: 'Список пользователей', icon: Users },
              { id: 'submissions', label: 'Проверка заданий', icon: CheckSquare },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'text-red-500 border-b-2 border-red-500 bg-red-500/10'
                    : 'text-gray-400 hover:text-white hover:bg-[#1A1A1A]'
                }`}
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {/* Create User Tab */}
          {activeTab === 'create' && (
            <motion.div
              key="create"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-md mx-auto"
            >
              <div className="arasaka-card">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center">
                    <UserPlus className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                      Создать пользователя
                    </h2>
                    <p className="text-gray-500 text-sm">Новый ученик академии</p>
                  </div>
                </div>

                <form onSubmit={handleCreateUser} className="space-y-4">
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">ФИО</label>
                    <input
                      type="text"
                      required
                      value={newUser.name}
                      onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                      className="arasaka-input w-full"
                      placeholder="Иванов Иван Иванович"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Email</label>
                    <input
                      type="email"
                      required
                      value={newUser.email}
                      onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                      className="arasaka-input w-full"
                      placeholder="user@dialog.ru"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Пароль</label>
                    <input
                      type="text"
                      required
                      value={newUser.password}
                      onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                      className="arasaka-input w-full"
                      placeholder="минимум 6 символов"
                    />
                  </div>

                  <button type="submit" className="arasaka-btn w-full">
                    Создать пользователя
                  </button>

                  {createMessage && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={`p-3 rounded-lg text-sm text-center ${
                        createMessage.includes('успешно')
                          ? 'bg-green-600/20 text-green-400 border border-green-600/50'
                          : 'bg-red-600/20 text-red-400 border border-red-600/50'
                      }`}
                    >
                      {createMessage}
                    </motion.div>
                  )}
                </form>
              </div>
            </motion.div>
          )}

          {/* Users List Tab */}
          {activeTab === 'users' && (
            <motion.div
              key="users"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  Пользователи ({users.length})
                </h2>
              </div>

              <div className="grid gap-4">
                {users.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <Users className="w-16 h-16 mx-auto mb-4 opacity-30" />
                    <p>Пока нет пользователей</p>
                  </div>
                ) : (
                  users.map((user) => {
                    const progress = adminStore.getUserProgress(user.id);
                    const percentage = Math.round((progress.approved / progress.total) * 100);
                    
                    return (
                      <motion.div
                        key={user.id}
                        layout
                        className="arasaka-card"
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-white">{user.name}</h3>
                            <p className="text-gray-500 text-sm">{user.email}</p>
                            <p className="text-gray-600 text-xs mt-1">
                              Создан: {new Date(user.createdAt).toLocaleDateString('ru-RU')}
                            </p>
                          </div>

                          <div className="flex items-center gap-6">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-red-500" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                                {progress.approved}/{progress.total}
                              </div>
                              <div className="text-gray-500 text-xs">прогресс</div>
                            </div>

                            <div className="w-32">
                              <div className="progress-bar h-2">
                                <motion.div
                                  className="progress-bar-fill"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${percentage}%` }}
                                />
                              </div>
                              <div className="text-center text-gray-500 text-xs mt-1">{percentage}%</div>
                            </div>

                            <button
                              onClick={() => adminStore.deleteUser(user.id)}
                              className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                              title="Удалить пользователя"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </motion.div>
          )}

          {/* Submissions Tab */}
          {activeTab === 'submissions' && (
            <motion.div
              key="submissions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  Задания на проверку ({pendingSubmissions.length})
                </h2>
              </div>

              <div className="grid gap-4">
                {pendingSubmissions.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <CheckSquare className="w-16 h-16 mx-auto mb-4 opacity-30" />
                    <p>Нет заданий на проверку</p>
                  </div>
                ) : (
                  pendingSubmissions.map((submission) => (
                    <motion.div
                      key={submission.id}
                      layout
                      className="arasaka-card border-yellow-600/30"
                    >
                      <div
                        onClick={() => setExpandedSubmission(
                          expandedSubmission === submission.id ? null : submission.id
                        )}
                        className="cursor-pointer"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-yellow-600/20 rounded-lg flex items-center justify-center">
                              <span className="text-yellow-500 font-bold">
                                {String(submission.lessonId).padStart(2, '0')}
                              </span>
                            </div>
                            <div>
                              <h3 className="text-white font-medium">{submission.userName}</h3>
                              <p className="text-gray-500 text-sm">{submission.lessonTitle}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-yellow-500 text-sm">Ожидает проверки</span>
                            {expandedSubmission === submission.id ? (
                              <ChevronUp size={18} className="text-gray-500" />
                            ) : (
                              <ChevronDown size={18} className="text-gray-500" />
                            )}
                          </div>
                        </div>
                      </div>

                      <AnimatePresence>
                        {expandedSubmission === submission.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 pt-4 border-t border-[#262626]">
                              <div className="bg-[#0D0D0D] rounded-lg p-4 mb-4">
                                <h4 className="text-gray-400 text-sm mb-2">Ответ пользователя:</h4>
                                <p className="text-white whitespace-pre-wrap">{submission.answer}</p>
                              </div>

                              <div className="mb-4">
                                <label className="block text-gray-400 text-sm mb-2">
                                  <MessageSquare size={14} className="inline mr-2" />
                                  Комментарий (необязательно)
                                </label>
                                <textarea
                                  value={adminComment}
                                  onChange={(e) => setAdminComment(e.target.value)}
                                  className="arasaka-input w-full h-24 resize-none"
                                  placeholder="Ваш комментарий к заданию..."
                                />
                              </div>

                              <div className="flex gap-3">
                                <button
                                  onClick={() => handleApprove(submission.id, submission.userId, submission.lessonId)}
                                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                                >
                                  <Check size={18} />
                                  Принять
                                </button>
                                <button
                                  onClick={() => handleReject(submission.id, submission.userId, submission.lessonId)}
                                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                                >
                                  <X size={18} />
                                  Отклонить
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
