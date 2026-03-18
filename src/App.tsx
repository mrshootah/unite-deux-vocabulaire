import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Brain, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight, 
  RotateCcw, 
  Trophy, 
  XCircle,
  Search,
  LayoutGrid,
  List,
  ArrowLeftRight,
  Filter
} from 'lucide-react';
import { vocabulary, Word } from './vocabulary';

type Mode = 'learn' | 'quiz' | 'list';
type Direction = 'fr-de' | 'de-fr';
type FilterType = 'all' | 'word' | 'sentence';

export default function App() {
  const [mode, setMode] = useState<Mode>('learn');
  const [direction, setDirection] = useState<Direction>('fr-de');
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [quizFinished, setQuizFinished] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [quizOptions, setQuizOptions] = useState<string[]>([]);

  // Filter and Shuffle vocabulary
  const filteredAndShuffledVocab = useMemo(() => {
    let list = vocabulary;
    if (filterType !== 'all') {
      list = list.filter(w => w.type === filterType);
    }
    return [...list].sort(() => Math.random() - 0.5);
  }, [filterType]);

  const currentWord = filteredAndShuffledVocab[currentIndex];

  // Generate quiz options
  useEffect(() => {
    if (mode === 'quiz' && currentWord) {
      const targetLang = direction === 'fr-de' ? 'german' : 'french';
      const others = vocabulary
        .filter(w => w.id !== currentWord.id && w.type === currentWord.type)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(w => w[targetLang]);
      
      const correctOption = currentWord[targetLang];
      setQuizOptions([...others, correctOption].sort(() => Math.random() - 0.5));
    }
  }, [currentIndex, mode, currentWord, direction]);

  const handleNext = () => {
    setIsFlipped(false);
    if (currentIndex < filteredAndShuffledVocab.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      if (mode === 'quiz') setQuizFinished(true);
      else setCurrentIndex(0);
    }
  };

  const handlePrev = () => {
    setIsFlipped(false);
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleQuizAnswer = (answer: string) => {
    const targetLang = direction === 'fr-de' ? 'german' : 'french';
    const isCorrect = answer === currentWord[targetLang];
    if (isCorrect) setScore(prev => ({ ...prev, correct: prev.correct + 1 }));
    setScore(prev => ({ ...prev, total: prev.total + 1 }));
    
    setTimeout(() => {
      handleNext();
    }, 600);
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setScore({ correct: 0, total: 0 });
    setQuizFinished(false);
  };

  const listVocab = vocabulary.filter(w => 
    w.french.toLowerCase().includes(searchQuery.toLowerCase()) ||
    w.german.toLowerCase().includes(searchQuery.toLowerCase()) ||
    w.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleDirection = () => {
    setDirection(prev => prev === 'fr-de' ? 'de-fr' : 'fr-de');
    resetQuiz();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2ED] text-[#1A1A1A] font-sans selection:bg-[#FF6321]/20">
      {/* Navigation Header - Enhanced for iPad */}
      <header className="border-b border-black/10 px-6 py-5 flex flex-col lg:flex-row items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-50 gap-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#FF6321] rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-[#FF6321]/20">
            P
          </div>
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight">Le Petit Prof</h1>
            <p className="text-[10px] uppercase tracking-widest text-black/40 font-bold hidden md:block">Vokabeltrainer Pro</p>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
          <nav className="flex gap-1 bg-black/5 p-1.5 rounded-2xl w-full sm:w-auto">
            {(['learn', 'quiz', 'list'] as const).map((m) => (
              <button 
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 sm:flex-none px-6 py-2.5 rounded-xl text-sm font-bold transition-all active:scale-95 ${mode === m ? 'bg-white shadow-md text-black' : 'text-black/50 hover:text-black'}`}
              >
                {m === 'learn' ? 'Lernen' : m === 'quiz' ? 'Quiz' : 'Liste'}
              </button>
            ))}
          </nav>

          {mode !== 'list' && (
            <div className="flex gap-3 w-full sm:w-auto">
              <button 
                onClick={toggleDirection}
                className="flex-1 sm:flex-none px-5 py-2.5 bg-white border border-black/10 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-black/5 active:scale-95 transition-all shadow-sm"
              >
                <ArrowLeftRight size={16} />
                {direction === 'fr-de' ? 'FR → DE' : 'DE → FR'}
              </button>
              
              <div className="relative flex-1 sm:flex-none">
                <select 
                  value={filterType}
                  onChange={(e) => { setFilterType(e.target.value as FilterType); setCurrentIndex(0); }}
                  className="w-full appearance-none px-5 py-2.5 bg-white border border-black/10 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6321]/20 transition-all shadow-sm pr-10"
                >
                  <option value="all">Alles</option>
                  <option value="word">Wörter</option>
                  <option value="sentence">Sätze</option>
                </select>
                <Filter size={14} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-black/30" />
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full p-6 md:p-12 lg:p-16 flex flex-col">
        <AnimatePresence mode="wait">
          {mode === 'learn' && currentWord && (
            <motion.div 
              key="learn"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="flex-1 flex flex-col items-center justify-center gap-10"
            >
              <div className="text-center space-y-3">
                <span className="inline-block px-4 py-1.5 bg-[#FF6321]/10 text-[#FF6321] rounded-full text-xs font-mono uppercase tracking-widest font-bold">
                  {currentWord.type === 'sentence' ? 'Beispielsatz' : 'Vokabel'} &bull; {currentWord.category}
                </span>
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-display italic leading-tight">
                  {direction === 'fr-de' ? 'Übersetze ins Deutsche' : 'Übersetze ins Französische'}
                </h2>
                <p className="text-black/40 font-medium text-lg">Tippe auf die Karte zum Umdrehen</p>
              </div>

              <div className="relative w-full max-w-lg aspect-[4/3] perspective-1000 group cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
                <motion.div 
                  className="w-full h-full relative"
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 25 }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Front */}
                  <div className="absolute inset-0 bg-white rounded-[40px] shadow-2xl shadow-black/5 border border-black/5 flex flex-col items-center justify-center p-10 md:p-16 backface-hidden">
                    <h3 className="text-3xl md:text-5xl font-display text-center leading-relaxed">
                      {direction === 'fr-de' ? currentWord.french : currentWord.german}
                    </h3>
                    <div className="absolute bottom-10 flex items-center gap-3 text-black/20">
                      <RotateCcw size={20} />
                      <span className="text-sm font-bold uppercase tracking-widest">Umdrehen</span>
                    </div>
                  </div>

                  {/* Back */}
                  <div className="absolute inset-0 bg-[#FF6321] rounded-[40px] shadow-2xl shadow-[#FF6321]/20 flex flex-col items-center justify-center p-10 md:p-16 backface-hidden text-white" style={{ transform: 'rotateY(180deg)' }}>
                    <h3 className="text-3xl md:text-5xl font-display text-center leading-relaxed">
                      {direction === 'fr-de' ? currentWord.german : currentWord.french}
                    </h3>
                    <div className="absolute bottom-10 flex items-center gap-3 text-white/50">
                      <RotateCcw size={20} />
                      <span className="text-sm font-bold uppercase tracking-widest">Umdrehen</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="flex items-center gap-10">
                <button 
                  onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                  disabled={currentIndex === 0}
                  className="w-16 h-16 rounded-full border-2 border-black/5 flex items-center justify-center hover:bg-white active:scale-90 transition-all disabled:opacity-20 shadow-sm"
                >
                  <ChevronLeft size={32} />
                </button>
                <div className="flex flex-col items-center">
                  <span className="font-mono text-xl font-black text-black/80">
                    {currentIndex + 1}
                  </span>
                  <span className="text-[10px] font-mono uppercase text-black/30 tracking-tighter">von {filteredAndShuffledVocab.length}</span>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); handleNext(); }}
                  className="w-16 h-16 rounded-full bg-black text-white flex items-center justify-center hover:bg-[#FF6321] active:scale-90 transition-all shadow-xl shadow-black/10"
                >
                  <ChevronRight size={32} />
                </button>
              </div>
            </motion.div>
          )}

          {mode === 'quiz' && !quizFinished && currentWord && (
            <motion.div 
              key="quiz"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="flex-1 flex flex-col items-center justify-center gap-12"
            >
              <div className="w-full max-w-3xl space-y-10">
                <div className="flex justify-between items-center bg-white/40 p-6 rounded-3xl border border-black/5">
                  <div className="space-y-1">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#FF6321] font-bold">
                      {currentWord.type === 'sentence' ? 'Satz-Quiz' : 'Vokabel-Quiz'}
                    </span>
                    <h2 className="text-3xl font-display font-bold">Wähle die Übersetzung</h2>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-display font-bold text-[#FF6321]">{score.correct} <span className="text-black/20 text-2xl">/ {score.total}</span></div>
                    <div className="text-[10px] font-mono uppercase text-black/40 font-bold">Punkte</div>
                  </div>
                </div>

                <div className="bg-white p-12 md:p-20 rounded-[40px] shadow-xl shadow-black/5 border border-black/5 text-center">
                  <h3 className="text-4xl md:text-6xl font-display italic text-[#FF6321] leading-tight">
                    {direction === 'fr-de' ? currentWord.french : currentWord.german}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {quizOptions.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleQuizAnswer(option)}
                      className="p-8 text-left bg-white border-2 border-transparent rounded-3xl hover:border-[#FF6321] hover:bg-[#FF6321]/5 active:scale-[0.98] transition-all group flex items-center justify-between shadow-sm"
                    >
                      <span className="text-xl font-bold text-black/80">{option}</span>
                      <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center group-hover:bg-[#FF6321] group-hover:text-white transition-all">
                        <ChevronRight size={20} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {mode === 'quiz' && quizFinished && (
            <motion.div 
              key="quiz-result"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 flex flex-col items-center justify-center text-center gap-10"
            >
              <div className="w-32 h-32 bg-[#FF6321]/10 text-[#FF6321] rounded-[40px] flex items-center justify-center rotate-12 shadow-inner">
                <Trophy size={64} />
              </div>
              <div className="space-y-3">
                <h2 className="text-6xl font-display font-bold">Magnifique!</h2>
                <p className="text-2xl text-black/50 font-medium">Du hast das Quiz erfolgreich beendet.</p>
              </div>
              <div className="bg-white px-20 py-12 rounded-[50px] shadow-2xl shadow-black/5 border border-black/5">
                <div className="text-8xl font-display font-bold text-[#FF6321]">{Math.round((score.correct / score.total) * 100)}%</div>
                <div className="text-sm font-mono uppercase tracking-[0.3em] mt-4 text-black/30 font-black">Genauigkeit</div>
              </div>
              <button 
                onClick={resetQuiz}
                className="px-10 py-5 bg-black text-white rounded-2xl font-black text-lg hover:bg-[#FF6321] active:scale-95 transition-all flex items-center gap-3 shadow-xl shadow-black/20"
              >
                <RotateCcw size={24} />
                Nochmal versuchen
              </button>
            </motion.div>
          )}

          {mode === 'list' && (
            <motion.div 
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-10"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#FF6321] font-bold">Bibliothek</span>
                  <h2 className="text-5xl font-display font-bold">Vokabelschatz</h2>
                </div>
                <div className="relative w-full md:w-96">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-black/30" size={20} />
                  <input 
                    type="text" 
                    placeholder="Suche nach Wörtern oder Themen..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-14 pr-6 py-4 bg-white border-2 border-black/5 rounded-2xl focus:outline-none focus:border-[#FF6321] focus:ring-4 focus:ring-[#FF6321]/5 transition-all shadow-sm text-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {listVocab.map((word) => (
                  <div key={word.id} className="bg-white p-8 rounded-3xl flex items-center justify-between group hover:shadow-lg hover:shadow-black/5 transition-all border border-black/5">
                    <div className="space-y-2">
                      <div className="text-2xl font-display font-bold group-hover:text-[#FF6321] transition-colors">{word.french}</div>
                      <div className="text-lg text-black/40 font-medium">{word.german}</div>
                    </div>
                    <div className="flex flex-col items-end gap-3">
                      <span className="px-4 py-1.5 bg-black/5 rounded-xl text-[10px] font-mono uppercase text-black/50 font-black tracking-widest">
                        {word.category}
                      </span>
                      <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${word.type === 'sentence' ? 'text-blue-500 border-blue-100 bg-blue-50' : 'text-emerald-500 border-emerald-100 bg-emerald-50'}`}>
                        {word.type === 'sentence' ? 'Satz' : 'Wort'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              
              {listVocab.length === 0 && (
                <div className="py-32 text-center space-y-6">
                  <div className="w-24 h-24 bg-black/5 rounded-full flex items-center justify-center mx-auto text-black/10">
                    <Search size={48} />
                  </div>
                  <p className="text-black/30 font-bold text-xl">Keine Einträge gefunden.</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="p-12 border-t border-black/5 text-center bg-white/30">
        <p className="text-[10px] font-mono text-black/20 uppercase tracking-[0.4em] font-black">
          Le Petit Prof &bull; iPad Optimized Edition &bull; 2026
        </p>
      </footer>
    </div>
  );
}
