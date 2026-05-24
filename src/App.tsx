/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { GameState, QuizQuestion, RoundResult } from "./types";
import SetupScreen from "./components/SetupScreen";
import QuestionCard from "./components/QuestionCard";
import ResultsScreen from "./components/ResultsScreen";
import { Compass, Globe, AlertTriangle, RefreshCw, Palette } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { TRANSLATIONS } from "./translations";
import { useTheme, ThemeType } from "./ThemeContext";

const TOTAL_ROUNDS = 5;

export default function App() {
  const { currentTheme, setTheme, themeStyles } = useTheme();
  const [isThemeOpen, setIsThemeOpen] = useState(false);

  const [state, setState] = useState<GameState>({
    apiKey: "",
    useGlobalKey: true, // Auto configuration
    hasServerKey: true,
    status: "setup",
    currentRound: 1,
    score: 0,
    currentQuestion: null,
    selectedAnswer: null,
    playedCities: [],
    history: [],
    error: null,
    language: "ar", // Default to Arabic
  });

  const [loadingStepIdx, setLoadingStepIdx] = useState(0);

  const t = TRANSLATIONS[state.language];
  const isRtl = state.language === "ar";

  // Rotate loading instructions during fetching delays
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (state.status === "loading") {
      interval = setInterval(() => {
        setLoadingStepIdx((prev) => (prev + 1) % t.loadingSteps.length);
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [state.status, t.loadingSteps.length]);

  // Handle global server key discovery check on mount
  useEffect(() => {
    fetch("/api/config")
      .then((res) => res.json())
      .then((data) => {
        setState((prev) => ({
          ...prev,
          hasServerKey: data.hasServerKey,
        }));
      })
      .catch((err) => console.error("Error checking host configuration:", err));
  }, []);

  // Set up credentials and boot sequence
  const handleStartGame = (key: string, useGlobal: boolean) => {
    setState((prev) => ({
      ...prev,
      apiKey: key,
      useGlobalKey: useGlobal,
      status: "loading",
      error: null,
    }));

    generateNextQuestion(key, useGlobal, [], state.language);
  };

  // Fetch from Express back-end
  const generateNextQuestion = async (
    key: string,
    useGlobal: boolean,
    alreadyPlayed: string[],
    currentLang: "ar" | "en"
  ) => {
    setState((prev) => ({ ...prev, status: "loading", error: null }));
    setLoadingStepIdx(0);

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (!useGlobal && key) {
      headers["x-gemini-api-key"] = key;
    }

    try {
      const response = await fetch("/api/quiz/generate", {
        method: "POST",
        headers,
        body: JSON.stringify({ played: alreadyPlayed, lang: currentLang }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || t.errorUnknown);
      }

      setState((prev) => ({
        ...prev,
        status: "playing",
        currentQuestion: data as QuizQuestion,
        selectedAnswer: null,
        error: null,
      }));
    } catch (err: any) {
      console.error("Quiz Fetch error:", err);
      setState((prev) => ({
        ...prev,
        status: "setup",
        error: err.message || t.errorDefault,
      }));
    }
  };

  // Submit guess
  const handleSelectAnswer = (answer: string) => {
    if (state.status !== "playing" || !state.currentQuestion) return;

    const isCorrect = answer === state.currentQuestion.correct_answer;
    const newScore = isCorrect ? state.score + 1 : state.score;

    setState((prev) => ({
      ...prev,
      status: "answered",
      score: newScore,
      selectedAnswer: answer,
    }));
  };

  // Progress route trigger
  const handleNextQuestion = () => {
    if (!state.currentQuestion || !state.selectedAnswer) return;

    const roundResult: RoundResult = {
      question: state.currentQuestion,
      selectedAnswer: state.selectedAnswer,
      isCorrect: state.selectedAnswer === state.currentQuestion.correct_answer,
    };

    const nextPlayed = [...state.playedCities, state.currentQuestion.correct_answer];
    const nextHistory = [...state.history, roundResult];
    const nextRound = state.currentRound + 1;

    if (nextRound > TOTAL_ROUNDS) {
      setState((prev) => ({
        ...prev,
        status: "finished",
        playedCities: nextPlayed,
        history: nextHistory,
      }));
    } else {
      setState((prev) => ({
        ...prev,
        currentRound: nextRound,
        playedCities: nextPlayed,
        history: nextHistory,
      }));
      generateNextQuestion(state.apiKey, state.useGlobalKey, nextPlayed, state.language);
    }
  };

  // Reset session
  const handleRestart = () => {
    setState((prev) => ({
      ...prev,
      status: "loading",
      currentRound: 1,
      score: 0,
      currentQuestion: null,
      selectedAnswer: null,
      playedCities: [],
      history: [],
      error: null,
    }));
    generateNextQuestion(state.apiKey, state.useGlobalKey, [], state.language);
  };

  // Reset back to thematic Home landing lounge
  const handleResetCredentials = () => {
    setState({
      apiKey: "",
      useGlobalKey: true,
      hasServerKey: true,
      status: "setup",
      currentRound: 1,
      score: 0,
      currentQuestion: null,
      selectedAnswer: null,
      playedCities: [],
      history: [],
      error: null,
      language: state.language,
    });
  };

  // Toggle Language
  const handleToggleLanguage = () => {
    const nextLang = state.language === "ar" ? "en" : "ar";
    setState((prev) => {
      const updated = { ...prev, language: nextLang };
      // If the user shifts language during loading or setup, they will get future loads in the updated language.
      // If we are actively in the setup screen, the whole static typography toggles immediately.
      return updated;
    });
  };

  return (
    <div
      className={`min-h-screen ${themeStyles.bg} flex flex-col transition-colors duration-300 font-sans`}
      id="app-root-container"
      dir={isRtl ? "rtl" : "ltr"}
    >
      {/* Sleek top navigation header */}
      <header className={`border-b ${themeStyles.headerBorder} ${themeStyles.headerBg} sticky top-0 z-[100] px-4 sm:px-6 py-4 transition-all duration-300`}>
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer select-none" onClick={handleResetCredentials} id="logo-header-group">
            <div className={`w-8 h-8 rounded-lg ${currentTheme === 'atlas' ? 'bg-[#5c3e21] text-[#f4ead5]' : currentTheme === 'nomad' ? 'bg-gradient-to-tr from-orange-400 to-rose-450 text-white' : 'bg-gradient-to-tr from-sky-500 to-blue-600 text-white'} flex items-center justify-center transition-all`}>
              <Compass className="w-4.5 h-4.5" />
            </div>
            <div>
              <span className={`font-bold tracking-tight flex items-center gap-1.5 font-display text-base transition-colors ${themeStyles.textColor}`}>
                {t.appName}
                <span className={`text-[10px] sm:text-xs font-mono font-medium px-2 py-0.5 rounded-full ${themeStyles.badgeBg} ${themeStyles.badgeText} border transition-all animate-pulse`}>
                  {t.global}
                </span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Thematic Travel Dropdown Switcher */}
            <div className="relative inline-block text-start" id="theme-selector-group">
              <button
                onClick={() => setIsThemeOpen(!isThemeOpen)}
                className={`flex items-center gap-1.5 px-3 py-1.5 ${themeStyles.btnSecondary} text-xs font-semibold tracking-tight transition-all duration-150 select-none cursor-pointer`}
                id="btn-theme-dropdown-trigger"
                title={state.language === "ar" ? "اختر مظهر اللعبة" : "Choose game aesthetic"}
              >
                <span className="text-sm select-none shrink-0">
                  {currentTheme === "atlas" ? "🗺️" : currentTheme === "nomad" ? "🏜️" : "💻"}
                </span>
                <span className="hidden sm:inline font-sans font-medium">{t.themeLabels[currentTheme]}</span>
                <span className="text-[9px] opacity-60">▼</span>
              </button>

              <AnimatePresence>
                {isThemeOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsThemeOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className={`absolute ${isRtl ? "left-0" : "right-0"} mt-2 w-48 rounded-xl ${themeStyles.cardBg} border shadow-2xl z-50 p-1`}
                      id="theme-dropdown-menu"
                    >
                      {(["modern", "atlas", "nomad"] as ThemeType[]).map((themeName) => (
                        <button
                          key={themeName}
                          onClick={() => {
                            setTheme(themeName);
                            setIsThemeOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-lg transition-colors duration-150 text-start cursor-pointer ${
                            currentTheme === themeName
                              ? `${themeName === 'atlas' ? 'bg-[#5c3e21]/15 text-[#5c3e21] font-bold' : themeName === 'nomad' ? 'bg-orange-100/60 text-orange-600 font-bold' : 'bg-slate-800 text-sky-450 font-bold'}`
                              : `${currentTheme === 'atlas' ? 'hover:bg-[#5c3e21]/5 text-[#3c2f2f]' : currentTheme === 'nomad' ? 'hover:bg-orange-100/10 text-neutral-700' : 'hover:bg-slate-850/50 text-slate-300'}`
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-sm select-none">
                              {themeName === "atlas" ? "🗺️" : themeName === "nomad" ? "🏜️" : "💻"}
                            </span>
                            <span className="font-sans">{t.themeLabels[themeName]}</span>
                          </div>
                          {currentTheme === themeName && <span className="text-xs">✓</span>}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Language Toggle Button */}
            <button
              onClick={handleToggleLanguage}
              className={`flex items-center gap-1.5 px-3 py-1.5 ${themeStyles.btnSecondary} text-xs font-mono transition-colors duration-150 cursor-pointer select-none`}
              id="btn-lang-toggle"
              title={state.language === "ar" ? "Switch to English" : "التحويل للغة العربية"}
            >
              <Globe className={`w-3.5 h-3.5 ${currentTheme === 'atlas' ? 'text-amber-805' : currentTheme === 'nomad' ? 'text-orange-500' : 'text-sky-400'} shrink-0`} />
              <span>{state.language === "ar" ? "English" : "العربية"}</span>
            </button>

            {state.status !== "setup" ? (
              <div className="flex items-center gap-3">
                <div className={`hidden sm:flex items-center gap-1.5 ${themeStyles.badgeBg} py-1 px-3 rounded-full border`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${currentTheme === 'atlas' ? 'bg-[#854d0e]' : currentTheme === 'nomad' ? 'bg-orange-500' : 'bg-emerald-400'} animate-pulse`} />
                  <span className={`text-[10px] font-sans font-semibold ${themeStyles.badgeText} uppercase tracking-wider`}>
                    {t.explorerActive}
                  </span>
                </div>
                <button
                  onClick={handleResetCredentials}
                  className={`text-xs font-sans ${themeStyles.btnSecondary} px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer select-none`}
                  title={t.quitGame}
                  id="btn-nav-credential-settings"
                >
                  {t.quitGame}
                </button>
              </div>
            ) : (
              <div className={`flex items-center gap-2 ${themeStyles.badgeBg} px-3 py-1.5 rounded-full text-[10px] font-mono ${themeStyles.badgeText} uppercase tracking-widest border`}>
                <span className={`w-1.5 h-1.5 rounded-full ${currentTheme === 'atlas' ? 'bg-amber-850' : currentTheme === 'nomad' ? 'bg-orange-400' : 'bg-teal-400'} animate-pulse`} />
                {t.gpsSecure}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Primary body screen section */}
      <main className="flex-grow flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-5xl mx-auto">
          {/* Error notifications and toasts */}
          {state.error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-md mx-auto mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-start"
              id="global-error-card"
            >
              <div className="flex gap-3">
                <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-bold text-zinc-200 text-xs uppercase tracking-wider font-sans">
                    {t.errorTitle}
                  </h4>
                  <p className="text-zinc-400 text-xs mt-1 leading-relaxed">
                    {state.error}
                  </p>
                  <div className="mt-4 flex items-center gap-2 justify-start">
                    <button
                      onClick={handleResetCredentials}
                      className={`px-3 py-1.5 ${themeStyles.btnSecondary} font-medium text-xs rounded-lg font-sans transition-all duration-150 select-none cursor-pointer`}
                    >
                      {t.errorReturn}
                    </button>
                    <button
                      onClick={() => handleStartGame("", true)}
                      className={`px-3 py-1.5 ${themeStyles.btnPrimary} text-xs font-sans flex items-center gap-1.5 transition-all duration-150 select-none cursor-pointer`}
                    >
                      <RefreshCw className="w-3 h-3 text-current" />
                      {t.errorRetry}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          <AnimatePresence mode="wait">
            {/* Setup flow routing */}
            {state.status === "setup" && (
              <SetupScreen onStartGame={handleStartGame} language={state.language} key="setup" />
            )}

            {/* Seamless Location generation states */}
            {state.status === "loading" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-md mx-auto py-16 flex flex-col items-center justify-center text-center"
                key="loading"
                id="loading-status-overlay"
              >
                <div className="relative mb-6">
                  {/* Outer animated rotation rings */}
                  <div className={`w-20 h-20 rounded-full border ${currentTheme === 'atlas' ? 'border-[#854d0e]/20 border-t-[#854d0e]' : currentTheme === 'nomad' ? 'border-orange-200/25 border-t-orange-500' : 'border-emerald-500/20 border-t-emerald-400'} animate-spin shrink-0`} />
                  <div className={`absolute inset-2 w-16 h-16 rounded-full border ${currentTheme === 'atlas' ? 'border-[#854d0e]/10 border-b-[#854d0e]/60' : currentTheme === 'nomad' ? 'border-amber-200/10 border-b-rose-500' : 'border-blue-500/10 border-b-blue-400'} animate-spin-slow shrink-0`} />
                  <div className="absolute inset-0 flex items-center justify-center font-display">
                    <Globe className={`w-6 h-6 animate-pulse shrink-0 ${currentTheme === "atlas" ? "text-amber-800" : currentTheme === "nomad" ? "text-orange-500" : "text-sky-400"}`} />
                  </div>
                </div>

                <h3 className={`text-xs font-semibold tracking-wider font-sans uppercase ${themeStyles.mutedText}`}>
                  {t.loadingRound.replace("{round}", String(state.currentRound)).replace("{total}", String(TOTAL_ROUNDS))}
                </h3>
                <h2 className={`text-lg font-bold font-sans mt-2 mb-1 ${themeStyles.textColor}`}>
                  {t.loadingTitle}
                </h2>

                <p className={`text-xs font-sans min-h-6 transition-all duration-300 ${themeStyles.mutedText}`} id="loading-subtitles">
                  {t.loadingSteps[loadingStepIdx]}
                </p>
              </motion.div>
            )}

            {/* Active Quiz Card states */}
            {(state.status === "playing" || state.status === "answered") && state.currentQuestion && (
              <QuestionCard
                key="question-playing"
                question={state.currentQuestion}
                currentRound={state.currentRound}
                totalRounds={TOTAL_ROUNDS}
                score={state.score}
                selectedAnswer={state.selectedAnswer}
                onSelectAnswer={handleSelectAnswer}
                onNextQuestion={handleNextQuestion}
                language={state.language}
              />
            )}

            {/* Complete Performance Recap views */}
            {state.status === "finished" && (
              <ResultsScreen
                key="results"
                score={state.score}
                totalQuestions={TOTAL_ROUNDS}
                history={state.history}
                onRestart={handleRestart}
                language={state.language}
              />
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Minimal Footer alignment */}
      <footer className={`py-6 border-t border-dashed ${themeStyles.footerBorder} text-center transition-colors duration-300`}>
        <p className={`text-[10px] font-sans ${themeStyles.mutedText} tracking-wider select-none text-center`}>
          Gemini Powered • Build with AI: Masr Edition
        </p>
      </footer>
    </div>
  );
}
