/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { QuizQuestion } from "../types";
import { CheckCircle2, XCircle, Trophy, Globe, ArrowLeft, ArrowRight, HelpCircle } from "lucide-react";
import { motion } from "motion/react";
import { TRANSLATIONS, Language } from "../translations";
import { useTheme } from "../ThemeContext";

interface QuestionCardProps {
  question: QuizQuestion;
  currentRound: number;
  totalRounds: number;
  score: number;
  selectedAnswer: string | null;
  onSelectAnswer: (answer: string) => void;
  onNextQuestion: () => void;
  language: Language;
  key?: string;
}

export default function QuestionCard({
  question,
  currentRound,
  totalRounds,
  score,
  selectedAnswer,
  onSelectAnswer,
  onNextQuestion,
  language,
}: QuestionCardProps) {
  const { currentTheme, themeStyles } = useTheme();
  const isAnswered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === question.correct_answer;
  const isRtl = language === "ar";

  // Derive progress percentage
  const progressPercent = ((currentRound - 1) / totalRounds) * 100;

  const t = TRANSLATIONS[language];
  const choiceLetters = t.choiceLetters;
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const formatMessage = (template: string, replacements: { [key: string]: string }) => {
    let result = template;
    Object.entries(replacements).forEach(([key, value]) => {
      result = result.replace(new RegExp(`{${key}}`, "g"), value);
    });
    return result;
  };

  const accentColorClass = currentTheme === "atlas" ? "text-[#854d0e]" : currentTheme === "nomad" ? "text-orange-500" : "text-sky-450";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className={`max-w-2xl mx-auto w-full text-start ${themeStyles.fontPrimary}`}
      id="question-card-container"
      dir={isRtl ? "rtl" : "ltr"}
    >
      {/* Game Head Metrics Block */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2">
          <span className={`text-xs font-sans font-semibold tracking-wider ${themeStyles.mutedText}`}>
            {t.currentProgress}
          </span>
          <span className={`text-xs font-mono font-bold px-3 py-1 rounded-lg border ${
            currentTheme === 'atlas'
              ? 'bg-[#dfd1b3] text-stone-900 border-[#bcae91]'
              : currentTheme === 'nomad'
              ? 'bg-orange-100/60 text-orange-600 border-orange-150'
              : 'bg-slate-950 text-slate-200 border-slate-800/80'
          }`} id="round-indicator">
            {currentRound} / {totalRounds}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className={`text-xs font-sans font-bold ${currentTheme === 'atlas' ? 'text-amber-900' : 'text-orange-500'}`} id="score-indicator">
            {formatMessage(t.scorePoints, { score: String(score) })}
          </span>
          <Trophy className={`w-4 h-4 ${currentTheme === 'atlas' ? 'text-amber-900' : 'text-orange-500'} shrink-0`} />
        </div>
      </div>

      {/* Progress Bar with modern animation */}
      <div className={`w-full h-1.5 rounded-full overflow-hidden mb-6 border ${themeStyles.progressBg}`}>
        <motion.div
          initial={{ width: `${progressPercent}%` }}
          animate={{ width: `${((currentRound - 1 + (isAnswered ? 1 : 0)) / totalRounds) * 100}%` }}
          transition={{ duration: 0.4 }}
          className={`h-full ${themeStyles.progressBar} rounded-full`}
        />
      </div>

      {/* Clue Panel sheet card */}
      <div className={`${themeStyles.cardBg} p-6 sm:p-8 relative overflow-hidden mb-6 transition-all duration-300`}>
        {/* Decorative background glows */}
        {isAnswered ? (
          isCorrect ? (
            <div className={`absolute -top-10 w-44 h-44 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none ${isRtl ? "left-0" : "right-0"}`} />
          ) : (
            <div className={`absolute -top-10 w-44 h-44 bg-rose-500/10 rounded-full blur-3xl pointer-events-none ${isRtl ? "left-0" : "right-0"}`} />
          )
        ) : (
          <div className={`absolute -top-10 w-44 h-44 ${currentTheme === 'atlas' ? 'bg-[#854d0e]/5' : currentTheme === 'nomad' ? 'bg-orange-400/8' : 'bg-sky-500/5'} rounded-full blur-3xl pointer-events-none ${isRtl ? "left-0" : "right-0"}`} />
        )}

        {/* Info header bar on Clue segment */}
        <div className={`flex items-center justify-between gap-4 mb-4 pb-4 border-b ${themeStyles.borderColor}`}>
          <div className="flex items-center gap-2">
            <Globe className={`w-4 h-4 ${themeStyles.mutedText} shrink-0`} />
            <span className={`text-xs tracking-wider font-sans ${themeStyles.mutedText}`}>
              {t.clueHeader}
            </span>
          </div>

          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${themeStyles.badgeBg}`}>
            <span className={`text-[10px] font-mono tracking-widerInverse ${themeStyles.badgeText}`}>{t.explorationStation}</span>
            <span className={`w-1.5 h-1.5 rounded-full ${accentColorClass} animate-pulse`} />
          </div>
        </div>

        {/* Text paragraph */}
        <div className="min-h-24 flex flex-col justify-center">
          <blockquote className={`text-justify leading-relaxed text-sm sm:text-base selection:bg-black/10 select-all ${themeStyles.textColor} ${currentTheme === 'atlas' ? 'font-serif' : 'font-sans'}`} id="clue-text">
            " {question.fact} "
          </blockquote>
        </div>

        <div className={`mt-6 flex items-center gap-2 text-xs ${themeStyles.mutedText}`}>
          <HelpCircle className="w-4 h-4 opacity-70 shrink-0" />
          <span>{t.analyzeTip}</span>
        </div>
      </div>

      {/* Multiple-Choice Selections layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6" id="choices-grid">
        {question.choices.map((choice, index) => {
          const isSelected = selectedAnswer === choice;
          const isChoiceCorrect = choice === question.correct_answer;

          const baseButtonClass = `w-full text-start p-4 border font-sans select-none tracking-tight transition-all duration-150 cursor-pointer text-sm sm:text-base inline-flex items-center justify-between gap-3 ${
            currentTheme === 'nomad' ? 'rounded-2xl' : currentTheme === 'atlas' ? 'rounded-lg' : 'rounded-xl'
          } `;
          let buttonClass = baseButtonClass;
          let statusIcon = null;

          if (!isAnswered) {
            buttonClass += themeStyles.choiceBtnDefault + " hover:scale-[1.015] active:scale-[0.985]";
          } else {
            if (isSelected) {
              if (isChoiceCorrect) {
                buttonClass += themeStyles.choiceBtnSelectedCorrect;
                statusIcon = <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />;
              } else {
                buttonClass += themeStyles.choiceBtnSelectedIncorrect;
                statusIcon = <XCircle className="w-5 h-5 text-rose-500 shrink-0" />;
              }
            } else if (isChoiceCorrect) {
              buttonClass += themeStyles.choiceBtnCorrectReveal;
              statusIcon = <CheckCircle2 className="w-5 h-5 text-emerald-500/60 shrink-0" />;
            } else {
              buttonClass += `opacity-30 ${currentTheme === 'atlas' ? 'border-[#c0b094]/50 text-[#3c2f2f]/40 bg-transparent' : 'border-black/5 text-neutral-400 bg-transparent'} cursor-not-allowed`;
            }
          }

          return (
            <motion.button
              key={choice}
              whileTap={!isAnswered ? { scale: 0.985 } : undefined}
              disabled={isAnswered}
              onClick={() => onSelectAnswer(choice)}
              className={buttonClass}
              id={`choice-${index + 1}`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-6 h-6 flex items-center justify-center text-xs font-bold leading-none select-none shrink-0 font-mono ${themeStyles.choiceLetterBg}`}>
                  {choiceLetters[index]}
                </span>
                <span className="font-sans font-medium leading-tight text-start">{choice}</span>
              </div>
              {statusIcon}
            </motion.button>
          );
        })}
      </div>

      {/* Answer Actions Drawer */}
      {isAnswered && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`flex flex-col sm:flex-row items-center justify-between gap-4 p-4 ${themeStyles.cardBg} border ${themeStyles.borderColor} transition-all duration-300`}
          id="action-feedback-bar"
        >
          <div className="text-start flex items-start gap-4">
            {isCorrect ? (
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 shrink-0 hidden sm:block">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            ) : (
              <div className="p-2 rounded-lg bg-rose-500/10 text-rose-500 shrink-0 hidden sm:block">
                <XCircle className="w-5 h-5" />
              </div>
            )}
            <div>
              <h4 className={`text-xs font-bold uppercase ${themeStyles.mutedText} font-sans`}>
                {isCorrect ? t.correctFeedbackTitle : t.incorrectFeedbackTitle}
              </h4>
              <p className={`text-xs mt-1 leading-relaxed ${themeStyles.textColor}`}>
                {isCorrect ? (
                  <span>
                    {formatMessage(t.correctFeedbackText, { correct_answer: question.correct_answer })}
                  </span>
                ) : (
                  <span>
                    {formatMessage(t.incorrectFeedbackText, {
                      selectedAnswer: selectedAnswer || "",
                      correct_answer: question.correct_answer,
                    })}
                  </span>
                )}
              </p>
            </div>
          </div>

          <button
            onClick={onNextQuestion}
            className={`w-full sm:w-auto flex items-center justify-center gap-2 py-2.5 px-6 ${themeStyles.btnPrimary} text-sm font-sans transition-all duration-150 select-none cursor-pointer shrink-0`}
            id="btn-next-question"
          >
            {currentRound === totalRounds ? t.btnFinalResults : t.btnNext}
            <ArrowIcon className="w-4 h-4 shrink-0" />
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}
