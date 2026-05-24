/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const TRANSLATIONS = {
  ar: {
    // Header
    appName: "خمن أين؟",
    global: "العالمية",
    explorerActive: "المستكشف نشط",
    quitGame: "إنهاء اللعبة",
    gpsSecure: "الاتصال بالخريطة: آمن",
    themeLabels: {
      atlas: "خريطة الأطلس",
      modern: "أفق الرحّالة",
      nomad: "شفق البادية"
    },
    
    // Setup
    aroundTheWorld: "حول العالم",
    liveAdventure: "مغامرة حية",
    smartCompanion: "رفيقك الذكي",
    welcomeTitle: "خمن أين؟",
    welcomeDesc: "انطلق في رحلة استكشاف جغرافية تفاعلية مشوقة. فكك الرموز الخفية، المعالم التاريخية، والتلميحات الثقافية التي يصنعها ذكاء جيمي الاصطناعي فوريًا.",
    decodeTitle: "فك الرموز",
    decodeDesc: "اكتشف الأسرار الجغرافية والتراثية والقصص الفريدة لكل معلم من دون معرفة الاسم الصريح للمدينة مسبقًا.",
    navigatorTitle: "المستكشف العالمي",
    navigatorDesc: "اختبر دقة حدسك الجغرافي عبر 5 جولات مشوقة لتصل في النهاية إلى رتبة المستكشف العالمي الأكبر.",
    btnStart: "ابدأ المغامرة والاستكشاف",
    aiDisclaimer: "البحث والاستكشاف مدعوم كلياً بتقنيات Gemini 3.5 اللحظية",
    statRounds: "الجولات",
    statRoundsValue: "5 تحديات استكشافية",
    statRating: "التقييم",
    statRatingValue: "تقدير ذكي ديناميكي",
    statAi: "الذكاء الاصطناعي",
    statAiValue: "جيمي الحيّ",
    
    // Loading
    loadingRound: "الجولة {round} من {total}",
    loadingTitle: "جاري تحميل اللغز وتحديد الإحداثيات...",
    loadingSteps: [
      "رسم الخرائط وتحديد الإحداثيات الجغرافية...",
      "اختيار نقطة استكشاف مثيرة للاهتمام على كوكب الأرض...",
      "الاستعانة برسّام خرائط ذكاء جيمي الاصطناعي...",
      "صياغة تلميح غامض ومكثّف للمدينة المستهدفة...",
      "ابتكار خيارات مقنعة وممتعة لتحدي معلوماتك الجغرافية..."
    ],

    // Error
    errorTitle: "خطأ في تحديد المسار",
    errorReturn: "العودة للقائمة الرئيسية",
    errorRetry: "إعادة البحث عن موقع",
    errorDefault: "خطأ في الشبكة. تعذر الاتصال بذكاء جيمي الاصطناعي حاليًا. يرجى المحاولة لاحقًا.",
    errorUnknown: "خطأ غير متوقع أثناء تكوين لغز الخريطة.",

    // QuizCard
    currentProgress: "التقدم الحالي",
    scorePoints: "النتيجة: {score} نقاط",
    clueHeader: "تلميح الموقع الجغرافي لمغامرة اليوم",
    explorationStation: "محطة الاستكشاف",
    analyzeTip: "حلل المعالم والقصص أو العادات والثقافة المذكورة لمعرفة المدينة المقصودة.",
    choiceLetters: ["أ", "ب", "ج", "د"],
    correctFeedbackTitle: "إجابة ذكية وصحيحة!",
    incorrectFeedbackTitle: "أوشكت على الوصول!",
    correctFeedbackText: "لقد خمنت الموقع الصحيح بنجاح وهو {correct_answer}. أحسنت صنعًا!",
    incorrectFeedbackText: "لقد اخترت {selectedAnswer}. المدينة الصحيحة كانت {correct_answer}.",
    btnNext: "الموقع التالي",
    btnFinalResults: "مشاهدة النتيجة النهائية",

    // ResultsScreen
    adventureCompleted: "اكتملت المغامرة!",
    scoreSummary: "ملخص درجات الاستكشاف الجغرافي",
    earnedRank: "الرتبة المستحقة",
    btnRestart: "ابدأ رحلة جديدة",
    reviewTitle: "سجل تفاصيل ومراجعة المواقع",
    reviewRoundBadge: "الجولة {num}",
    correctBadge: "صحيحة",
    incorrectBadge: "خاطئة",
    yourSelection: "إجابتك المقترحة:",
    targetCity: "المدينة المستهدفة:",
    
    ranks: {
      perfect: "مستكشف العالم الأكبر 🏆",
      expert: "ملاّح خبير وماهر 🌍",
      skilled: "رسام خرائط متمكن 🗺️",
      aspiring: "مستكشف واعد ومثابر 🧭",
      lost: "تائه في أرجاء العالم 📍"
    }
  },
  en: {
    // Header
    appName: "Guess Where?",
    global: "Global",
    explorerActive: "Explorer Active",
    quitGame: "Quit Game",
    gpsSecure: "Map Connection: Secure",
    themeLabels: {
      atlas: "Atlas Map",
      modern: "Modern Horizon",
      nomad: "Sunset Nomad"
    },
    
    // Setup
    aroundTheWorld: "Around the World",
    liveAdventure: "Live Adventure",
    smartCompanion: "Smart Companion",
    welcomeTitle: "Guess Where?",
    welcomeDesc: "Embark on an interactive geographic voyage. Decode cryptic stories, landmarks, and cultural hints generated live by Gemini AI.",
    decodeTitle: "Decode Clues",
    decodeDesc: "Discover geographic, heritage secrets and unique stories of each landmark without knowing the city name beforehand.",
    navigatorTitle: "Global Navigator",
    navigatorDesc: "Test your geographic instincts across 5 engaging rounds to claim the rank of Ultimate World Explorer.",
    btnStart: "Begin Adventure & Exploration",
    aiDisclaimer: "Search and exploration is fully powered by Gemini 3.5 live technology",
    statRounds: "Rounds",
    statRoundsValue: "5 Explored Challenges",
    statRating: "Rating",
    statRatingValue: "Dynamic Smart Rating",
    statAi: "AI Engine",
    statAiValue: "Gemini Live",
    
    // Loading
    loadingRound: "Round {round} of {total}",
    loadingTitle: "Loading puzzle and pinning coordinates...",
    loadingSteps: [
      "Drawing maps and pinning geographic coordinates...",
      "Choosing an engaging checkpoint on planet Earth...",
      "Enlisting the help of Gemini AI Cartographer...",
      "Crafting a mysterious and dense clue for the target city...",
      "Creating plausible and fun choices to challenge your geographic knowledge..."
    ],

    // Error
    errorTitle: "Navigation Routing Error",
    errorReturn: "Return to Welcome Lounge",
    errorRetry: "Retry Map Search",
    errorDefault: "Network issue. Unable to connect to Gemini AI right now. Please try again later.",
    errorUnknown: "An unexpected error occurred while generating the quiz question.",

    // QuizCard
    currentProgress: "Current Progress",
    scorePoints: "Score: {score} Points",
    clueHeader: "Geographic location clue for today's adventure",
    explorationStation: "Exploration Station",
    analyzeTip: "Analyze landmarks, stories, custom habits or culture mentioned to figure out the intended city.",
    choiceLetters: ["A", "B", "C", "D"],
    correctFeedbackTitle: "Smart & Correct Guess!",
    incorrectFeedbackTitle: "Almost there!",
    correctFeedbackText: "You successfully guessed the correct location: {correct_answer}. Well done!",
    incorrectFeedbackText: "You chose {selectedAnswer}. The correct city was {correct_answer}.",
    btnNext: "Next Destination",
    btnFinalResults: "View Final Results",

    // ResultsScreen
    adventureCompleted: "Adventure Completed!",
    scoreSummary: "Geographic Exploration Score Summary",
    earnedRank: "Earned Rank",
    btnRestart: "Begin a New Voyage",
    reviewTitle: "Log Details & Location Review",
    reviewRoundBadge: "Round {num}",
    correctBadge: "Correct",
    incorrectBadge: "Incorrect",
    yourSelection: "Your Selection:",
    targetCity: "Target City:",
    
    ranks: {
      perfect: "Ultimate World Explorer 🏆",
      expert: "Expert Navigator 🌍",
      skilled: "Skilled Cartographer 🗺️",
      aspiring: "Aspiring Explorer 🧭",
      lost: "Lost Wanderer 📍"
    }
  }
};

export type Language = "ar" | "en";
