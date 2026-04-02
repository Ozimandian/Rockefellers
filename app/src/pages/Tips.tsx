import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, MessageSquare, Target, Zap, Filter, X, ChevronRight } from 'lucide-react';
import { tips } from '../data/courseData';
import GlitchText from '../components/GlitchText';

const categories = [
  { id: 'all', label: 'Все', icon: Filter },
  { id: 'Разговор', label: 'Разговор', icon: MessageSquare },
  { id: 'Настрой', label: 'Настрой', icon: Zap },
  { id: 'Организация', label: 'Организация', icon: Target },
  { id: 'Мотивация', label: 'Мотивация', icon: Lightbulb },
  { id: 'Лайфхак', label: 'Лайфхак', icon: Lightbulb },
  { id: 'Настойчивость', label: 'Настойчивость', icon: Target },
];

const categoryColors: Record<string, string> = {
  'Разговор': 'border-blue-600/50 bg-blue-600/10',
  'Настрой': 'border-yellow-600/50 bg-yellow-600/10',
  'Организация': 'border-green-600/50 bg-green-600/10',
  'Мотивация': 'border-purple-600/50 bg-purple-600/10',
  'Лайфхак': 'border-cyan-600/50 bg-cyan-600/10',
  'Настойчивость': 'border-orange-600/50 bg-orange-600/10',
};

export default function Tips() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTip, setSelectedTip] = useState<typeof tips[0] | null>(null);

  const filteredTips = useMemo(() => {
    if (selectedCategory === 'all') return tips;
    return tips.filter(tip => tip.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-black pt-16">
      {/* Header */}
      <section className="relative py-16 bg-[#0A0A0A] border-b border-[#262626]">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-600/20 border border-yellow-600/50 rounded-full mb-6">
              <Lightbulb className="w-4 h-4 text-yellow-500" />
              <span className="text-yellow-400 text-sm tracking-widest uppercase">Полезное</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <GlitchText text="БАЗА ЗНАНИЙ" intensity="medium" />
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Советы, лайфхаки и рекомендации от опытных продажников. 
              Мелочи, которые делают большую разницу.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-6 bg-black border-b border-[#262626] sticky top-16 z-30">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all ${
                    selectedCategory === category.id
                      ? 'bg-red-600 text-white'
                      : 'bg-[#1A1A1A] text-gray-400 hover:text-white hover:bg-[#262626]'
                  }`}
                >
                  <Icon size={14} />
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tips Grid */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredTips.map((tip, index) => (
                <motion.div
                  key={tip.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedTip(tip)}
                  className={`group cursor-pointer rounded-lg border p-6 transition-all hover:scale-[1.02] ${
                    categoryColors[tip.category] || 'border-gray-600/50 bg-gray-600/10'
                  }`}
                >
                  {/* Category badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs uppercase tracking-widest text-gray-500">
                      {tip.category}
                    </span>
                    <Lightbulb className="w-5 h-5 text-gray-600 group-hover:text-yellow-500 transition-colors" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-yellow-500 transition-colors" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                    {tip.title}
                  </h3>

                  {/* Preview */}
                  <p className="text-gray-400 text-sm line-clamp-3">
                    {tip.content}
                  </p>

                  {/* Read more */}
                  <div className="flex items-center gap-2 mt-4 text-yellow-500 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Читать</span>
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredTips.length === 0 && (
            <div className="text-center py-20">
              <Lightbulb className="w-16 h-16 text-gray-700 mx-auto mb-4" />
              <h3 className="text-xl text-white mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Ничего не найдено
              </h3>
              <p className="text-gray-500">Выбери другую категорию</p>
            </div>
          )}
        </div>
      </section>

      {/* Tip Detail Modal */}
      <AnimatePresence>
        {selectedTip && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTip(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-2xl border rounded-lg overflow-hidden ${
                categoryColors[selectedTip.category] || 'border-gray-600/50 bg-[#0D0D0D]'
              }`}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedTip(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors z-10"
              >
                <X size={24} />
              </button>

              <div className="p-8">
                {/* Category */}
                <div className="flex items-center gap-2 mb-4">
                  <Lightbulb size={16} className="text-yellow-500" />
                  <span className="text-xs text-yellow-500 uppercase tracking-widest">
                    {selectedTip.category}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  {selectedTip.title}
                </h2>

                {/* Content */}
                <div className="bg-black/30 rounded-lg p-6 mb-6">
                  <p className="text-gray-300 leading-relaxed text-lg">
                    {selectedTip.content}
                  </p>
                </div>

                {/* Action buttons */}
                <div className="flex gap-4">
                  <button
                    onClick={() => setSelectedTip(null)}
                    className="arasaka-btn flex-1"
                  >
                    Закрыть
                  </button>
                </div>
              </div>

              {/* Decorative line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-600 to-transparent" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quote Section */}
      <section className="py-20 bg-[#0A0A0A] border-t border-[#262626]">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="text-6xl text-yellow-600/30 mb-6">"</div>
            <blockquote className="text-xl md:text-2xl text-white font-light mb-6 leading-relaxed">
              Клиенты чувствуют уверенность быстрее, чем слышат аргументы.
            </blockquote>
            <cite className="text-gray-500 not-italic">
              — Максим Батырев, «45 татуировок менеджера»
            </cite>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
