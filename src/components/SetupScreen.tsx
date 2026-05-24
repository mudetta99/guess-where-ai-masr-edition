/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Compass, ArrowLeft, ArrowRight, Sparkles, Map, Globe, Plane, Navigation } from "lucide-react";
import { motion } from "motion/react";
import { TRANSLATIONS, Language } from "../translations";
import { useTheme } from "../ThemeContext";

interface SetupScreenProps {
  onStartGame: (key: string, useGlobal: boolean) => void;
  language: Language;
  key?: string;
}

export default function SetupScreen({ onStartGame, language }: SetupScreenProps) {
  const { currentTheme, themeStyles } = useTheme();
  
  const handleBeginVoyage = () => {
    onStartGame("", true);
  };

  const t = TRANSLATIONS[language];
  const ArrowIcon = language === "ar" ? ArrowLeft : ArrowRight;
  const isRtl = language === "ar";

  // Accent colors for current theme
  const accentColorClass = currentTheme === "atlas" ? "text-amber-900" : currentTheme === "nomad" ? "text-orange-500" : "text-emerald-400";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto w-full px-1"
      id="adventure-landing-container"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className={`${themeStyles.cardBg} p-6 sm:p-10 relative overflow-hidden transition-all duration-300`}>
        {/* Decorative ambient travel maps glows */}
        <div className={`absolute top-0 w-64 h-64 ${themeStyles.accentGlow1} rounded-full blur-3xl pointer-events-none ${isRtl ? "left-0" : "right-0"}`} />
        <div className={`absolute bottom-0 w-64 h-64 ${themeStyles.accentGlow2} rounded-full blur-3xl pointer-events-none ${isRtl ? "right-0" : "left-0"}`} />

        {/* Floating Travel Badges Ribbon */}
        <div className="flex flex-wrap justify-center gap-3 mb-6 relative z-10">
          <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] sm:text-xs font-sans font-medium ${themeStyles.badgeBg} ${themeStyles.badgeText} tracking-wider uppercase transition-all`}>
            <Globe className="w-3.5 h-3.5 shrink-0" />
            {t.aroundTheWorld}
          </span>
          <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] sm:text-xs font-sans font-medium ${themeStyles.badgeBg} ${themeStyles.badgeText} tracking-wider uppercase transition-all`}>
            <Plane className="w-3.5 h-3.5 shrink-0 animate-pulse" />
            {t.liveAdventure}
          </span>
          <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] sm:text-xs font-sans font-medium ${themeStyles.badgeBg} ${themeStyles.badgeText} tracking-wider uppercase transition-all`}>
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            {t.smartCompanion}
          </span>
        </div>

        {/* Central visual Compass element */}
        <div className="flex justify-center mb-6 relative group z-10">
          <div className={`absolute -inset-1 rounded-full bg-gradient-to-r ${currentTheme === 'atlas' ? 'from-amber-800 to-amber-650 opacity-15' : 'from-emerald-500 to-teal-400 opacity-20'} blur-md group-hover:opacity-35 transition-opacity duration-300`} />
          <div className={`relative w-20 h-20 rounded-2xl ${currentTheme === 'atlas' ? 'bg-[#dfd1b3] text-amber-950' : currentTheme === 'nomad' ? 'bg-orange-50 text-orange-500' : 'bg-zinc-950 text-emerald-400'} flex items-center justify-center border ${themeStyles.borderColor} shadow-xl overflow-hidden transition-all`}>
            <div className={`absolute inset-2 rounded-full border border-dashed ${currentTheme === 'atlas' ? 'border-amber-800/20' : 'border-zinc-800/40'} animate-spin-slow pointer-events-none`} />
            <Compass className={`w-9 h-9 ${accentColorClass} shrink-0`} />
          </div>
        </div>

        {/* Main Display Typography */}
        <h1 className={`text-4xl sm:text-5xl font-extrabold text-center tracking-tight font-display mb-4 select-none transition-all duration-300 ${
          currentTheme === 'atlas'
            ? 'text-amber-950 font-serif'
            : currentTheme === 'nomad'
            ? 'text-transparent bg-clip-text bg-gradient-to-tr from-orange-500 via-rose-500 to-violet-500'
            : 'text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-400'
        }`}>
          {t.welcomeTitle}
        </h1>
        <p className={`text-center text-sm sm:text-base font-sans max-w-lg mx-auto leading-relaxed mb-8 transition-colors duration-300 ${themeStyles.mutedText}`}>
          {t.welcomeDesc}
        </p>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 relative z-10" id="voyage-info-shelf">
          <div className={`p-4 rounded-xl border ${themeStyles.borderColor} ${currentTheme === 'atlas' ? 'bg-[#dfd1b3]/40' : currentTheme === 'nomad' ? 'bg-white/50' : 'bg-zinc-950/40'} hover:bg-opacity-80 transition-all flex items-start gap-3`}>
            <div className={`p-2.5 rounded-lg ${themeStyles.badgeBg} ${themeStyles.badgeText} shrink-0 mt-0.5`}>
              <Map className="w-4.5 h-4.5" />
            </div>
            <div>
              <h4 className={`font-semibold text-sm font-display text-start ${themeStyles.textColor}`}>{t.decodeTitle}</h4>
              <p className={`text-xs mt-1 leading-relaxed text-start ${themeStyles.mutedText}`}>
                {t.decodeDesc}
              </p>
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${themeStyles.borderColor} ${currentTheme === 'atlas' ? 'bg-[#dfd1b3]/40' : currentTheme === 'nomad' ? 'bg-white/50' : 'bg-zinc-950/40'} hover:bg-opacity-80 transition-all flex items-start gap-3`}>
            <div className={`p-2.5 rounded-lg ${themeStyles.badgeBg} ${themeStyles.badgeText} shrink-0 mt-0.5`}>
              <Navigation className="w-4.5 h-4.5" />
            </div>
            <div>
              <h4 className={`font-semibold text-sm font-display text-start ${themeStyles.textColor}`}>{t.navigatorTitle}</h4>
              <p className={`text-xs mt-1 leading-relaxed text-start ${themeStyles.mutedText}`}>
                {t.navigatorDesc}
              </p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="space-y-4 text-center relative z-10" id="adventure-landing-actions">
          <button
            onClick={handleBeginVoyage}
            className={`w-full flex items-center justify-center gap-3.5 py-4 px-6 ${themeStyles.btnPrimary} active:scale-[0.995] text-base font-sans transition-all duration-150 select-none cursor-pointer`}
            id="btn-begin-journey"
          >
            {t.btnStart}
            <ArrowIcon className="w-5 h-5" />
          </button>

          <p className={`text-[11px] ${themeStyles.mutedText} font-mono tracking-wide mt-2`}>
            {t.aiDisclaimer}
          </p>
        </div>

        {/* Technical Stats Segment */}
        <div className={`mt-8 border-t ${themeStyles.borderColor} pt-6 flex items-center justify-around text-center relative z-10`}>
          <div className="flex flex-col items-center">
            <span className={`text-[10px] ${themeStyles.mutedText} font-mono uppercase`}>{t.statRounds}</span>
            <span className={`text-base font-bold font-display ${themeStyles.textColor}`}>{t.statRoundsValue}</span>
          </div>
          <div className={`w-px h-6 ${themeStyles.borderColor}`} />
          <div className="flex flex-col items-center">
            <span className={`text-[10px] ${themeStyles.mutedText} font-mono uppercase`}>{t.statRating}</span>
            <span className={`text-base font-bold font-display ${themeStyles.textColor}`}>{t.statRatingValue}</span>
          </div>
          <div className={`w-px h-6 ${themeStyles.borderColor}`} />
          <div className="flex flex-col items-center">
            <span className={`text-[10px] ${themeStyles.mutedText} font-mono uppercase`}>{t.statAi}</span>
            <span className={`text-base font-bold font-display ${accentColorClass}`}>{t.statAiValue}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
