import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, BookOpen, Tag, ChevronRight } from 'lucide-react';
import { terms } from '../data/courseData';
import GlitchText from '../components/GlitchText';

const categories = ['Все', 'Продажи', 'Техническое'];

export default function Terms() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [selectedTerm, setSelectedTerm] = useState<typeof terms[0] | null>(null);

  const filteredTerms = useMemo(() => {
    return terms.filter(term => {
      const matchesSearch = term.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          term.definition.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'Все' || term.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const groupedTerms = useMemo(() => {
    const grouped: Record<string, typeof terms> = {};
    filteredTerms.forEach(term => {
      const firstLetter = term.term[0].toUpperCase();
      if (!grouped[firstLetter]) {
        grouped[firstLetter] = [];
      }
      grouped[firstLetter].push(term);
    });
    return grouped;
  }, [filteredTerms]);

  const sortedLetters = Object.keys(groupedTerms).sort();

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
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-600/20 border border-red-600/50 rounded-full mb-6">
              <BookOpen className="w-4 h-4 text-red-500" />
              <span className="text-red-400 text-sm tracking-widest uppercase">Справочник</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <GlitchText text="БИБЛИАРИЙ" intensity="medium" />
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Термины и определения, которые должен знать каждый продажник. 
              От базовых понятий до технических деталей.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-black border-b border-[#262626] sticky top-16 z-30">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
              <input
                type="text"
                placeholder="Поиск терминов..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="arasaka-input w-full pl-12"
              />
            </div>

            {/* Category filters */}
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-3 rounded-lg text-sm whitespace-nowrap transition-all ${
                    selectedCategory === category
                      ? 'bg-red-600 text-white'
                      : 'bg-[#1A1A1A] text-gray-400 hover:text-white hover:bg-[#262626]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Results count */}
          <div className="mt-4 text-gray-500 text-sm">
            Найдено: <span className="text-white">{filteredTerms.length}</span> терминов
          </div>
        </div>
      </section>

      {/* Terms List */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          {sortedLetters.length > 0 ? (
            <div className="space-y-12">
              {sortedLetters.map((letter) => (
                <motion.div
                  key={letter}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="scroll-mt-48"
                >
                  {/* Letter header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-xl" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                        {letter}
                      </span>
                    </div>
                    <div className="flex-1 h-px bg-gradient-to-r from-red-600/50 to-transparent" />
                  </div>

                  {/* Terms grid */}
                  <div className="grid md:grid-cols-2 gap-4">
                    {groupedTerms[letter].map((term) => (
                      <motion.div
                        key={term.id}
                        layoutId={term.id}
                        onClick={() => setSelectedTerm(term)}
                        className="arasaka-card cursor-pointer group"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Tag size={14} className="text-red-500" />
                              <span className="text-xs text-gray-500 uppercase">{term.category}</span>
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-red-500 transition-colors" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                              {term.term}
                            </h3>
                            <p className="text-gray-400 text-sm line-clamp-2">{term.definition}</p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-red-500 group-hover:translate-x-1 transition-all flex-shrink-0 ml-4" />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <BookOpen className="w-16 h-16 text-gray-700 mx-auto mb-4" />
              <h3 className="text-xl text-white mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Ничего не найдено
              </h3>
              <p className="text-gray-500">Попробуй изменить поисковый запрос</p>
            </div>
          )}
        </div>
      </section>

      {/* Term Detail Modal */}
      {selectedTerm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedTerm(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#0D0D0D] border border-[#262626] rounded-lg overflow-hidden"
          >
            {/* Corner decorations */}
            <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-red-600" />
            <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-red-600" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-red-600" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-red-600" />

            <div className="p-8">
              {/* Category badge */}
              <div className="flex items-center gap-2 mb-4">
                <Tag size={14} className="text-red-500" />
                <span className="text-xs text-red-500 uppercase tracking-widest">{selectedTerm.category}</span>
              </div>

              {/* Term */}
              <h2 className="text-3xl font-bold text-white mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                {selectedTerm.term}
              </h2>

              {/* Definition */}
              <div className="bg-[#1A1A1A] border-l-4 border-red-600 rounded-r-lg p-6 mb-6">
                <p className="text-gray-300 leading-relaxed text-lg">{selectedTerm.definition}</p>
              </div>

              {/* Close button */}
              <button
                onClick={() => setSelectedTerm(null)}
                className="arasaka-btn w-full"
              >
                Закрыть
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Quick nav */}
      <div className="fixed bottom-8 right-8 hidden lg:flex flex-col gap-2">
        {sortedLetters.map((letter) => (
          <button
            key={letter}
            onClick={() => {
              const element = document.querySelector(`[data-letter="${letter}"]`);
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-8 h-8 text-xs text-gray-500 hover:text-red-500 hover:bg-red-600/20 rounded transition-all"
          >
            {letter}
          </button>
        ))}
      </div>
    </div>
  );
}
