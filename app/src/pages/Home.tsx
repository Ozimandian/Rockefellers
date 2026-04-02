import { motion } from 'framer-motion';
import { BookOpen, Target, TrendingUp, Users, Zap, Award, ChevronRight } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { courseDays } from '../data/courseData';
import GlitchText from '../components/GlitchText';

interface HomeProps {
  onPageChange: (page: string) => void;
}

export default function Home({ onPageChange }: HomeProps) {
  const { user, isAuthenticated } = useAuthStore();
  
  const completedDays = courseDays.filter(day => day.status === 'completed').length;
  const progressPercent = (completedDays / courseDays.length) * 100;

  const stats = [
    { icon: BookOpen, label: 'Дней пройдено', value: `${completedDays}/${courseDays.length}`, color: 'text-red-500' },
    { icon: Target, label: 'Прогресс', value: `${Math.round(progressPercent)}%`, color: 'text-green-500' },
    { icon: Zap, label: 'Доступно', value: '7', color: 'text-yellow-500' },
    { icon: Award, label: 'Достижений', value: '3', color: 'text-purple-500' },
  ];

  const features = [
    {
      icon: TrendingUp,
      title: '18 дней продаж',
      description: 'Полный курс от новичка до профессионала',
      action: () => onPageChange('courses'),
    },
    {
      icon: BookOpen,
      title: 'Библиарий',
      description: 'Термины и определения для продажника',
      action: () => onPageChange('terms'),
    },
    {
      icon: Users,
      title: 'База знаний',
      description: 'Советы и лайфхаки от профи',
      action: () => onPageChange('tips'),
    },
  ];

  return (
    <div className="min-h-screen bg-black pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        
        {/* Red glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[100px]" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-red-600/20 border border-red-600/50 rounded-full mb-8"
            >
              <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
              <span className="text-red-400 text-sm tracking-widest uppercase">Отдел №1 • Цифровой Диалог</span>
            </motion.div>

            {/* Main Title */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <GlitchText
                text="ROCKEFELLERS"
                className="text-white"
                as="span"
                intensity="medium"
                continuous
              />
            </h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-red-600 tracking-[0.3em] uppercase mb-8"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              Academy
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="max-w-2xl mx-auto text-gray-400 text-lg mb-12 leading-relaxed"
            >
              Обучающая платформа для отдела продаж. 
              Мы продаем <span className="text-white font-medium">стабильную работу любого бизнеса</span>. 
              Интернет, телефония, видеонаблюдение — мы цифровой фундамент, на котором строится чужой бизнес.
            </motion.p>

            {/* Welcome message for logged in users */}
            {isAuthenticated && user && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="mb-8"
              >
                <p className="text-white text-lg">
                  С возвращением, <span className="text-red-500 font-medium">{user.name}</span>!
                </p>
              </motion.div>
            )}

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button
                onClick={() => onPageChange('courses')}
                className="arasaka-btn group"
              >
                Начать обучение
                <ChevronRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </button>
              <button
                onClick={() => onPageChange('terms')}
                className="arasaka-btn-outline"
              >
                Библиарий
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Decorative corners */}
        <div className="absolute top-20 left-10 w-32 h-32 border-l-2 border-t-2 border-red-600/30" />
        <div className="absolute top-20 right-10 w-32 h-32 border-r-2 border-t-2 border-red-600/30" />
        <div className="absolute bottom-20 left-10 w-32 h-32 border-l-2 border-b-2 border-red-600/30" />
        <div className="absolute bottom-20 right-10 w-32 h-32 border-r-2 border-b-2 border-red-600/30" />
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-[#262626] bg-[#0A0A0A]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * index }}
                className="text-center"
              >
                <stat.icon className={`w-8 h-8 mx-auto mb-3 ${stat.color}`} />
                <p className="text-3xl font-bold text-white mb-1" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  {stat.value}
                </p>
                <p className="text-gray-500 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Progress Bar */}
      <section className="py-8 bg-black">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex justify-between items-center mb-3">
            <span className="text-gray-400 text-sm">Прогресс курса</span>
            <span className="text-red-500 text-sm font-medium">{Math.round(progressPercent)}%</span>
          </div>
          <div className="progress-bar">
            <motion.div
              className="progress-bar-fill"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <GlitchText text="ВОЗМОЖНОСТИ" intensity="low" />
            </h2>
            <p className="text-gray-400">Всё необходимое для становления топовым продажником</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                onClick={feature.action}
                className="arasaka-card cursor-pointer group"
              >
                <div className="w-14 h-14 bg-red-600/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-600/30 transition-colors">
                  <feature.icon className="w-7 h-7 text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  {feature.title}
                </h3>
                <p className="text-gray-400 mb-4">{feature.description}</p>
                <div className="flex items-center text-red-500 text-sm group-hover:translate-x-2 transition-transform">
                  <span>Перейти</span>
                  <ChevronRight size={16} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 bg-[#0A0A0A] relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="text-6xl text-red-600/30 mb-6">"</div>
            <blockquote className="text-2xl md:text-3xl text-white font-light mb-6 leading-relaxed">
              Продажи — это способность делать так, чтобы люди принимали убеждения, которые вам нужны.
            </blockquote>
            <cite className="text-gray-500 not-italic">
              — Михаил Гребенюк
            </cite>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-black border-t border-[#262626]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-red-600 flex items-center justify-center rounded-sm">
                <span className="text-white font-black text-sm" style={{ fontFamily: 'Orbitron, sans-serif' }}>R</span>
              </div>
              <span className="text-gray-500 text-sm">Rockefellers Academy © 2025</span>
            </div>
            <div className="text-gray-600 text-xs mono">
              SYSTEM://READY
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
