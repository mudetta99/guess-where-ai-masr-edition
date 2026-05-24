/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from "react";

export type ThemeType = "atlas" | "modern" | "nomad";

export interface ThemeStyles {
  id: ThemeType;
  bg: string;
  textColor: string;
  mutedText: string;
  cardBg: string; // Including borders and background
  inputBg: string;
  borderColor: string;
  borderHover: string;
  fontPrimary: string;
  fontDisplay: string;
  fontMono: string;
  btnPrimary: string;
  btnSecondary: string;
  badgeBg: string;
  badgeText: string;
  accentGlow1: string;
  accentGlow2: string;
  progressBg: string;
  progressBar: string;
  choiceBtnDefault: string;
  choiceBtnSelectedCorrect: string;
  choiceBtnSelectedIncorrect: string;
  choiceBtnCorrectReveal: string;
  choiceLetterBg: string;
  clueQuoteBorder: string;
  headerBg: string;
  headerBorder: string;
  footerBorder: string;
}

export const THEME_CONFIGS: Record<ThemeType, ThemeStyles> = {
  modern: {
    id: "modern",
    bg: "bg-slate-900 text-slate-100 selection:bg-sky-500 selection:text-slate-950",
    textColor: "text-slate-100",
    mutedText: "text-slate-400",
    cardBg: "bg-slate-950/40 border border-slate-800/80 backdrop-blur-md shadow-2xl rounded-2xl",
    inputBg: "bg-slate-950 border-slate-850",
    borderColor: "border-slate-800/80",
    borderHover: "hover:border-slate-700",
    fontPrimary: "font-sans",
    fontDisplay: "font-display",
    fontMono: "font-mono",
    btnPrimary: "bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-450 hover:to-blue-550 text-white shadow-md shadow-sky-950/50 rounded-xl font-sans font-bold",
    btnSecondary: "bg-slate-900 hover:bg-slate-850 text-slate-300 rounded-xl border border-slate-805 font-sans font-semibold",
    badgeBg: "bg-sky-500/10 border border-sky-500/15",
    badgeText: "text-sky-400",
    accentGlow1: "bg-blue-500/10",
    accentGlow2: "bg-sky-500/10",
    progressBg: "bg-slate-950 border border-slate-800/20",
    progressBar: "bg-gradient-to-l from-emerald-500 to-teal-400",
    choiceBtnDefault: "bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-200 hover:bg-slate-850/60 rounded-xl",
    choiceBtnSelectedCorrect: "bg-emerald-500/10 border-emerald-500 text-emerald-400 font-semibold ring-2 ring-emerald-500/20 rounded-xl",
    choiceBtnSelectedIncorrect: "bg-rose-500/10 border-rose-500 text-rose-400 ring-2 ring-rose-500/20 rounded-xl",
    choiceBtnCorrectReveal: "bg-emerald-500/5 border-emerald-500/50 text-emerald-400 font-medium rounded-xl",
    choiceLetterBg: "bg-slate-950 border border-slate-800 text-slate-400 rounded-lg",
    clueQuoteBorder: "border-slate-800",
    headerBg: "bg-slate-950/85 border-b border-slate-900 backdrop-blur-md",
    headerBorder: "border-slate-900",
    footerBorder: "border-slate-900 border-dashed"
  },
  atlas: {
    id: "atlas",
    bg: "bg-[#f4ead5] text-[#3c2f2f] selection:bg-[#854d0e] selection:text-[#f4ead5]",
    textColor: "text-[#3c2f2f]",
    mutedText: "text-[#7c6959]",
    cardBg: "bg-[#ebdcb9] border border-[#c0b094] shadow-xl rounded-xl",
    inputBg: "bg-[#f3e5c8] border-[#c0b094]",
    borderColor: "border-[#c0b094]",
    borderHover: "hover:border-[#9c8969]",
    fontPrimary: "font-serif",
    fontDisplay: "font-serif font-bold tracking-tight",
    fontMono: "font-mono text-[11px] font-bold text-[#806855]",
    btnPrimary: "bg-[#5c3e21] hover:bg-[#483019] text-[#f4ead5] font-serif rounded-lg border border-[#3e2510] shadow-md shadow-stone-850/10 font-bold",
    btnSecondary: "bg-[#ebdcb9]/90 hover:bg-[#dbca9f] text-[#3c2f2f] rounded-lg border border-[#c0b094] font-serif font-semibold",
    badgeBg: "bg-[#854d0e]/10 border border-[#854d0e]/20",
    badgeText: "text-[#854d0e] font-serif font-bold",
    accentGlow1: "bg-[#854d0e]/5",
    accentGlow2: "bg-[#854d0e]/5",
    progressBg: "bg-[#ded0ac] border border-[#bdae91]/30",
    progressBar: "bg-gradient-to-l from-amber-800 to-[#854d0e]",
    choiceBtnDefault: "bg-[#dfd1b3]/80 border-[#bcae91] hover:border-[#97896d] text-[#3c2f2f] hover:bg-[#ebdcb5]/80 rounded-lg",
    choiceBtnSelectedCorrect: "bg-emerald-800/10 border-emerald-700 text-emerald-800 font-black ring-2 ring-emerald-800/25 rounded-lg",
    choiceBtnSelectedIncorrect: "bg-rose-800/15 border-rose-700 text-rose-800 ring-2 ring-rose-800/25 rounded-lg",
    choiceBtnCorrectReveal: "bg-emerald-800/5 border-emerald-700/50 text-emerald-700 font-medium rounded-lg",
    choiceLetterBg: "bg-[#eedfb9] border border-[#bcae91] text-[#7c6959] rounded-md",
    clueQuoteBorder: "border-[#c0b094]",
    headerBg: "bg-[#f4ead5]/90 border-b border-[#c8bfa6] backdrop-blur-md",
    headerBorder: "border-[#c8bfa6]",
    footerBorder: "border-[#c8bfa6] border-solid"
  },
  nomad: {
    id: "nomad",
    bg: "bg-orange-50 text-neutral-800 selection:bg-orange-200 selection:text-orange-900",
    textColor: "text-neutral-800",
    mutedText: "text-neutral-500",
    cardBg: "bg-white/90 border border-orange-200/90 shadow-2xl backdrop-blur-md rounded-3xl",
    inputBg: "bg-orange-50/50 border-orange-200",
    borderColor: "border-orange-200/90",
    borderHover: "hover:border-orange-350",
    fontPrimary: "font-sans",
    fontDisplay: "font-display font-black",
    fontMono: "font-mono",
    btnPrimary: "bg-gradient-to-tr from-orange-400 via-rose-450 to-violet-400 hover:opacity-95 text-white shadow-lg shadow-orange-300/20 rounded-full font-sans font-bold",
    btnSecondary: "bg-white hover:bg-orange-50 text-orange-600 rounded-full border border-orange-200/80 shadow-xs font-sans font-semibold",
    badgeBg: "bg-orange-50 hover:bg-orange-100/50 border border-orange-200",
    badgeText: "text-orange-600 font-semibold",
    accentGlow1: "bg-orange-400/10",
    accentGlow2: "bg-violet-400/10",
    progressBg: "bg-orange-100/40 border border-orange-200/10",
    progressBar: "bg-gradient-to-l from-orange-400 to-rose-400",
    choiceBtnDefault: "bg-white border border-orange-150 text-neutral-700 hover:bg-orange-50/30 hover:border-orange-250 hover:bg-orange-100/12 rounded-2xl",
    choiceBtnSelectedCorrect: "bg-emerald-500/10 border-emerald-500 text-emerald-600 font-semibold ring-2 ring-emerald-500/20 rounded-2xl",
    choiceBtnSelectedIncorrect: "bg-rose-500/10 border-rose-500 text-rose-500 ring-2 ring-rose-500/20 rounded-2xl",
    choiceBtnCorrectReveal: "bg-emerald-500/5 border-emerald-400/50 text-emerald-600 font-medium rounded-xl",
    choiceLetterBg: "bg-orange-50 border border-orange-150 text-orange-600 rounded-lg",
    clueQuoteBorder: "border-orange-200",
    headerBg: "bg-orange-50/90 border-b border-orange-100 backdrop-blur-md",
    headerBorder: "border-orange-100",
    footerBorder: "border-orange-100 border-dashed"
  }
};

interface ThemeContextType {
  currentTheme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  themeStyles: ThemeStyles;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [currentTheme, setThemeState] = useState<ThemeType>(() => {
    const saved = localStorage.getItem("guess-where-theme");
    return (saved as ThemeType) || "modern";
  });

  const setTheme = (theme: ThemeType) => {
    setThemeState(theme);
    localStorage.setItem("guess-where-theme", theme);
  };

  const themeStyles = THEME_CONFIGS[currentTheme];

  // Dynamically update document's body background and scrollbars/classes when theme changes to prevent flickering
  useEffect(() => {
    // Remove previous theme-related backgrounds from body
    document.body.className = `${themeStyles.bg} ${themeStyles.fontPrimary}`;
  }, [currentTheme, themeStyles]);

  return (
    <ThemeContext.Provider value={{ currentTheme, setTheme, themeStyles }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
