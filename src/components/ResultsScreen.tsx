/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { RoundResult } from "../types";
import { RotateCcw, Check, X, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { TRANSLATIONS, Language } from "../translations";
import { useTheme } from "../ThemeContext";

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  history: RoundResult[];
  onRestart: () => void;
  language: Language;
  key?: string;
}

export default function ResultsScreen({
  score,
  totalQuestions,
  history,
  onRestart,
  language,
}: ResultsScreenProps) {
  const { currentTheme, themeStyles } = useTheme();
  const isRtl = language === "ar";
  const t = TRANSLATIONS[language];

  // Map rank parameters with contrast awareness depending on background theme
  let rankLabel = "";
  let rankColor = "";
  let rankBadge = "";

  if (score === totalQuestions) {
    rankLabel = t.ranks.perfect;
    rankBadge = "🏆";
    rankColor = currentTheme === "atlas" ? "text-amber-900 font-extrabold" : currentTheme === "nomad" ? "text-amber-600 font-extrabold" : "text-amber-400 font-bold";
  } else if (score >= 4) {
    rankLabel = t.ranks.expert;
    rankBadge = "🌍";
    rankColor = currentTheme === "atlas" ? "text-emerald-800 font-bold" : currentTheme === "nomad" ? "text-emerald-600 font-bold" : "text-emerald-400 font-bold";
  } else if (score >= 3) {
    rankLabel = t.ranks.skilled;
    rankBadge = "🗺️";
    rankColor = currentTheme === "atlas" ? "text-teal-800 font-bold" : currentTheme === "nomad" ? "text-teal-600 font-bold" : "text-teal-400 font-bold";
  } else if (score >= 1) {
    rankLabel = t.ranks.aspiring;
    rankBadge = "🧭";
    rankColor = currentTheme === "atlas" ? "text-stone-700 font-medium" : currentTheme === "nomad" ? "text-neutral-605 font-medium" : "text-zinc-300 font-medium";
  } else {
    rankLabel = t.ranks.lost;
    rankBadge = "📍";
    rankColor = currentTheme === "atlas" ? "text-rose-800 font-bold" : currentTheme === "nomad" ? "text-rose-600 font-bold" : "text-rose-450 font-bold";
  }

  const formatMessage = (template: string, replacements: { [key: string]: string }) => {
    let result = template;
    Object.entries(replacements).forEach(([key, value]) => {
      result = result.replace(new RegExp(`{${key}}`, "g"), value);
    });
    return result;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`max-w-2xl mx-auto w-full space-y-8 text-start ${themeStyles.fontPrimary}`}
      id="results-screen-container"
      dir={isRtl ? "rtl" : "ltr"}
    >
      {/* Grade Summary Card Accent */}
      <div className={`${themeStyles.cardBg} text-center p-8 relative overflow-hidden transition-all duration-300`}>
        {/* Abstract atmospheric backdrop glows */}
        <div className={`absolute top-0 w-36 h-36 ${themeStyles.accentGlow1} rounded-full blur-2xl pointer-events-none ${isRtl ? "right-0" : "left-0"}`} />
        <div className={`absolute -bottom-8 w-36 h-36 ${themeStyles.accentGlow2} rounded-full blur-2xl pointer-events-none ${isRtl ? "left-0" : "right-0"}`} />

        <div className="flex justify-center mb-4 relative z-10">
          <div className="text-5xl shrink-0 p-2 select-none">
            {rankBadge}
          </div>
        </div>

        <h1 className={`text-4xl font-black text-center font-display tracking-tight mb-1 leading-tight relative z-10 ${themeStyles.textColor}`}>
          {t.adventureCompleted}
        </h1>
        <p className={`text-xs uppercase tracking-widest mt-1 mb-6 font-semibold relative z-10 ${themeStyles.mutedText}`}>
          {t.scoreSummary}
        </p>

        <div className="flex items-center justify-center gap-2 mb-4 relative z-10">
          <span className={`text-6xl font-black font-display ${themeStyles.textColor}`} id="final-score-value">
            {score}
          </span>
          <span className={`text-3xl font-light ${currentTheme === 'atlas' ? 'text-stone-400' : 'text-slate-705'}`}>/</span>
          <span className={`text-3xl font-bold font-display ${themeStyles.mutedText}`}>
            {totalQuestions}
          </span>
        </div>

        <div className="inline-flex flex-col items-center relative z-10">
          <span className={`text-[11px] uppercase tracking-wider ${themeStyles.mutedText} mb-0.5`}>{t.earnedRank}</span>
          <span className={`text-xl font-bold font-display ${rankColor} tracking-wide`} id="earned-rank-label">
            {rankLabel}
          </span>
        </div>

        <div className="mt-8 flex justify-center relative z-10">
          <button
            onClick={onRestart}
            className={`flex items-center gap-2 ${themeStyles.btnPrimary} font-bold py-3 px-8 text-sm transition-all duration-150 select-none cursor-pointer`}
            id="btn-restart-quiz"
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            {t.btnRestart}
          </button>
        </div>
      </div>

      {/* Review details history log block */}
      <div className="space-y-4">
        <h2 className={`text-sm font-bold tracking-wider uppercase ${themeStyles.mutedText} px-1 flex items-center gap-2 font-sans`}>
          <Sparkles className={`w-4 h-4 ${currentTheme === "atlas" ? "text-amber-800" : currentTheme === "nomad" ? "text-orange-500" : "text-sky-450"} shrink-0`} />
          {t.reviewTitle}
        </h2>

        {history.map((result, idx) => {
          const isCorrect = result.isCorrect;
          
          const feedbackCorrectClass = currentTheme === "atlas" ? "bg-emerald-800/10 text-emerald-800 border-emerald-700/20" : currentTheme === "nomad" ? "bg-emerald-100/50 text-emerald-600 border-emerald-200/60" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
          const feedbackIncorrectClass = currentTheme === "atlas" ? "bg-rose-800/10 text-rose-800 border-rose-700/20" : currentTheme === "nomad" ? "bg-rose-100/50 text-rose-500 border-rose-200/60" : "bg-rose-500/10 text-rose-450 border-rose-500/20";
          
          const labelSelectedColorClass = isCorrect 
            ? (currentTheme === "atlas" ? "text-emerald-800" : currentTheme === "nomad" ? "text-emerald-600" : "text-emerald-400") 
            : (currentTheme === "atlas" ? "text-rose-800" : currentTheme === "nomad" ? "text-rose-500" : "text-rose-450");
          const labelCorrectColorClass = currentTheme === "atlas" ? "text-emerald-800" : currentTheme === "nomad" ? "text-emerald-600" : "text-emerald-400";

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: isRtl ? 10 : -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`${themeStyles.cardBg} p-5 flex flex-col md:flex-row md:items-start gap-4 transition-all duration-300`}
              id={`history-row-${idx + 1}`}
            >
              {/* Score Indicator Column */}
              <div className={`flex items-center justify-between md:flex-col md:items-center gap-2 shrink-0 border-b md:border-b-0 ${isRtl ? "md:border-l md:pl-4" : "md:border-r md:pr-4"} ${themeStyles.borderColor} pb-3 md:pb-0 min-w-[100px]`}>
                <div className={`text-xs font-sans font-semibold ${themeStyles.mutedText}`}>
                  {formatMessage(t.reviewRoundBadge, { num: String(idx + 1) })}
                </div>

                {isCorrect ? (
                  <span className={`${feedbackCorrectClass} border px-3 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1`}>
                    <Check className="w-3.5 h-3.5" />
                    {t.correctBadge}
                  </span>
                ) : (
                  <span className={`${feedbackIncorrectClass} border px-3 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1`}>
                    <X className="w-3.5 h-3.5" />
                    {t.incorrectBadge}
                  </span>
                )}
              </div>

              {/* Review specifications */}
              <div className="flex-grow space-y-3">
                <blockquote className={`${themeStyles.textColor} text-xs sm:text-sm leading-relaxed italic ${isRtl ? "border-r-2 pr-3" : "border-l-2 pl-3"} ${themeStyles.borderColor} text-justify`}>
                  " {result.question.fact} "
                </blockquote>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className={`${themeStyles.mutedText} text-[10px] uppercase block mb-0.5 font-sans`}>{t.yourSelection}</span>
                    <span className={`font-semibold text-xs ${labelSelectedColorClass}`}>
                      {result.selectedAnswer}
                    </span>
                  </div>
                  <div>
                    <span className={`${themeStyles.mutedText} text-[10px] uppercase block mb-0.5 font-sans`}>{t.targetCity}</span>
                    <span className={`font-semibold text-xs ${labelCorrectColorClass}`}>
                      {result.question.correct_answer}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
