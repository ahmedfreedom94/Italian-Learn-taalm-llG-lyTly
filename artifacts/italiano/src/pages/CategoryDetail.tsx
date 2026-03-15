import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { ChevronLeft, Volume2 } from "lucide-react";
import { categories } from "@/data/vocabulary";
import { speakItalian } from "@/lib/speech";
import CalendarCard, { isCalendarWord } from "@/components/CalendarCard";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

export default function CategoryDetail() {
  const { id } = useParams();
  const category = categories.find((c) => c.id === id);

  if (!category) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center h-full p-6 text-center">
        <h2 className="text-2xl font-display text-slate-700 mb-4">Categoria non trovata!</h2>
        <Link href="/" className="bg-primary text-white px-6 py-3 rounded-xl font-bold card-pop inline-block">
          Torna alla Home
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full pb-8">
      {/* Header */}
      <header className="pt-8 pb-6 px-4 flex items-center gap-4 relative z-10">
        <Link href="/" className="block outline-none">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center card-pop text-slate-600"
          >
            <ChevronLeft className="w-7 h-7" strokeWidth={3} />
          </motion.button>
        </Link>
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 bg-white rounded-2xl py-3 px-4 shadow-sm border border-white flex items-center gap-3"
        >
          <span className="text-2xl">{category.emoji}</span>
          <h1 className="text-xl font-display font-bold text-slate-800 tracking-wide mt-1">
            {category.name}
          </h1>
        </motion.div>
      </header>

      {/* Words Grid */}
      <main className="flex-1 px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-3 gap-3 sm:gap-4"
        >
          {category.words.map((word, index) => {
            const useCalendar = isCalendarWord(word.word, category.id);

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-2xl p-3 flex flex-col items-center justify-between card-pop h-full border border-slate-50"
              >
                <div className="flex items-center justify-center my-2 w-full min-h-[56px]">
                  {useCalendar ? (
                    <CalendarCard word={word.word} categoryId={category.id} />
                  ) : /^\d[\d\s]*$/.test(word.emoji) ? (
                    <span
                      className="font-bold text-slate-700 leading-none text-center break-all"
                      style={{
                        fontSize:
                          word.emoji.replace(/\s/g, "").length <= 3
                            ? "2.4rem"
                            : word.emoji.replace(/\s/g, "").length <= 5
                            ? "1.6rem"
                            : "1.1rem",
                      }}
                    >
                      {word.emoji}
                    </span>
                  ) : (
                    <span className="text-4xl sm:text-5xl drop-shadow-sm">{word.emoji}</span>
                  )}
                </div>

                <div className="w-full flex flex-col items-center mt-auto">
                  <span
                    className="font-display font-bold text-[11px] sm:text-sm text-slate-700 uppercase text-center mb-2 line-clamp-1 w-full"
                    title={word.word}
                  >
                    {word.word}
                  </span>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => speakItalian(word.word)}
                    className="w-full bg-secondary text-white p-2 rounded-xl flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
                    aria-label={`Pronuncia ${word.word}`}
                  >
                    <Volume2 className="w-5 h-5" strokeWidth={2.5} />
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </main>
    </div>
  );
}
