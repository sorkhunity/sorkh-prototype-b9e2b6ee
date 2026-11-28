import React, { useState, useEffect } from 'react';
import { 
  Sparkles, BookOpen, Award, Trophy, Users, User, ShieldCheck, 
  PlayCircle, CheckCircle2, Lock, Flame, Zap, ChevronLeft, ArrowRight,
  HelpCircle, MessageSquare, Star, Gift, RotateCcw, Check, X, Menu
} from 'lucide-react';
import { INITIAL_USER, MOCK_CHAPTERS, MOCK_QUIZZES, MOCK_CHALLENGES, MOCK_LEADERBOARD } from './data/mockData';
import { UserProfile, Chapter, Lesson, Quiz, Challenge } from './types';
import { NovaBot } from './components/NovaBot';

export default function App() {
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'chapters' | 'quizzes' | 'challenges' | 'leaderboard' | 'parent' | 'profile'>('dashboard');
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleCompleteLesson = (lesson: Lesson) => {
    if (!user.completedLessons.includes(lesson.id)) {
      const newXp = user.xp + lesson.xpReward;
      const newLessons = [...user.completedLessons, lesson.id];
      setUser(prev => ({
        ...prev,
        xp: newXp,
        completedLessons: newLessons,
        gems: prev.gems + 10
      }));
      showToast(`تبریک! درس «${lesson.title}» تکمیل شد (+${lesson.xpReward} امتیاز و ۱۰ الماس)`);
    }
  };

  const handleUnlockChapter = (chapter: Chapter) => {
    if (user.gems >= 50 || chapter.isFree) {
      setUser(prev => ({
        ...prev,
        gems: chapter.isFree ? prev.gems : prev.gems - 50,
        purchasedChapters: [...prev.purchasedChapters, chapter.id],
        unlockedChapters: Array.from(new Set([...prev.unlockedChapters, chapter.id]))
      }));
      showToast(`فصل «${chapter.title}» با موفقیت باز شد!`);
    } else {
      showToast('الماس کافی برای باز کردن این فصل ندارید! (نیاز به ۵۰ الماس)');
    }
  };

  const handleQuizSubmit = (quiz: Quiz) => {
    let correctCount = 0;
    quiz.questions.forEach(q => {
      if (quizAnswers[q.id] === q.correctIndex) {
        correctCount++;
      }
    });
    const score = Math.round((correctCount / quiz.questions.length) * 100);
    setQuizScore(score);
    setQuizSubmitted(true);

    if (score >= 70 && !user.completedQuizzes.includes(quiz.id)) {
      setUser(prev => ({
        ...prev,
        xp: prev.xp + 100,
        gems: prev.gems + 25,
        completedQuizzes: [...prev.completedQuizzes, quiz.id]
      }));
      showToast(`آزمون با موفقیت قبول شدید! (+۱۰۰ امتیاز و ۲۵ الماس)`);
    } else {
      showToast(`نتیجه آزمون: ${score}٪. تلاش عالی بود!`);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1427] text-white font-sans selection:bg-[#B7E4F7] selection:text-[#0B1427]" dir="rtl">
      {/* Toast notification */}
      {toastMessage && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-[#B7E4F7] text-[#0B1427] px-5 py-3 rounded-2xl shadow-xl font-bold flex items-center gap-2.5 animate-bounce border border-white/20">
          <Sparkles className="w-5 h-5 text-amber-600" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#0B1427]/90 backdrop-blur-md border-b border-[#B7E4F7]/20 px-4 lg:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-[#1E293B] text-[#B7E4F7] hover:bg-[#B7E4F7]/20 transition-all"
            aria-label="منوی ناوبری"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#B7E4F7] to-white text-[#0B1427] flex items-center justify-center font-black text-xl shadow-lg">
              {user.avatar}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-sm sm:text-base tracking-wide text-white">آکادمی هوش مصنوعی نوا</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#B7E4F7]/20 text-[#B7E4F7] border border-[#B7E4F7]/30">کودک و نوجوان</span>
              </div>
              <p className="text-xs text-[#B7E4F7]/80">یادگیری هوش مصنوعی با بازی و هوش مصنوعی</p>
            </div>
          </div>
        </div>

        {/* User Stats Bar */}
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1E293B] border border-[#B7E4F7]/30 text-xs font-bold text-[#B7E4F7]">
            <Flame className="w-4 h-4 text-amber-400 fill-amber-400 animate-pulse" />
            <span>{user.streak} روز پیاپی</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1E293B] border border-[#B7E4F7]/30 text-xs font-bold text-emerald-400">
            <Zap className="w-4 h-4 fill-emerald-400" />
            <span>{user.xp} XP</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1E293B] border border-[#B7E4F7]/30 text-xs font-bold text-sky-300">
            <span className="text-base">💎</span>
            <span>{user.gems}</span>
          </div>
          <button 
            onClick={() => setActiveTab('profile')}
            className="w-10 h-10 rounded-xl bg-[#1E293B] border border-[#B7E4F7]/30 flex items-center justify-center text-lg hover:bg-[#B7E4F7]/20 transition-all"
            aria-label="پروفایل کاربری"
          >
            {user.avatar}
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Sidebar Nav */}
        <aside className={`lg:col-span-3 ${mobileMenuOpen ? 'block' : 'hidden'} lg:block space-y-2`}>
          <div className="bg-[#1E293B]/80 backdrop-blur-md rounded-3xl p-4 border border-[#B7E4F7]/20 shadow-xl space-y-1.5">
            <div className="px-3 py-2 text-xs font-bold text-[#B7E4F7]/70 uppercase tracking-wider">منوی اصلی</div>
            
            {[
              { id: 'dashboard', label: 'میز کار یادگیری', icon: BookOpen },
              { id: 'chapters', label: 'فصل‌ها و درس‌ها', icon: PlayCircle },
              { id: 'quizzes', label: 'آزمون‌ها و جوایز', icon: Award },
              { id: 'challenges', label: 'چالش‌های هوش مصنوعی', icon: Trophy },
              { id: 'leaderboard', label: 'جدول قهرمانان', icon: Users },
              { id: 'parent', label: 'پنل والدین و گزارش', icon: ShieldCheck },
              { id: 'profile', label: 'پروفایل و آواتار', icon: User },
            ].map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as any);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                    isActive 
                      ? 'bg-white text-[#0B1427] shadow-lg shadow-white/10 scale-[1.02]' 
                      : 'text-white/90 hover:bg-[#B7E4F7]/10 hover:text-[#B7E4F7]'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-[#0B1427]' : 'text-[#B7E4F7]'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Quick AI Assistant Card in Sidebar */}
          <div className="mt-4 p-4 rounded-3xl bg-gradient-to-br from-[#1E293B] to-[#0B1427] border border-[#B7E4F7]/30 text-white shadow-xl">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-2xl bg-[#B7E4F7]/20 flex items-center justify-center text-xl shadow-inner">🤖</div>
              <div>
                <h4 className="font-bold text-sm">دستیار ربو</h4>
                <p className="text-xs text-[#B7E4F7]">همراه درسی شما</p>
              </div>
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed mb-3">
              هر زمان سوالی داشتی از من بپرس تا مثل یک معلم خصوصی مهربان کمکت کنم!
            </p>
            <NovaBot compact initialMessage="سلام آریا! امروز کدام درس را مرور کنیم؟" />
          </div>
        </aside>

        {/* Content Area */}
        <main className="lg:col-span-9 space-y-6">

          {/* 1. DASHBOARD VIEW */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Hero Banner */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#1E293B] via-[#0B1427] to-[#1E293B] p-6 sm:p-8 border border-[#B7E4F7]/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-3 z-10 text-right">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B7E4F7]/20 text-[#B7E4F7] text-xs font-bold border border-[#B7E4F7]/30">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>خوش آمدید، {user.firstName} عزیز!</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                    امروز چه چیزی از هوش مصنوعی یاد می‌گیریم؟
                  </h1>
                  <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed">
                    تو در حال حاضر در مسیر تبدیل شدن به یک متخصص جوان هوش مصنوعی هستی. فصل دوم (مکالمه با ChatGPT) منتظر توست!
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button 
                      onClick={() => setActiveTab('chapters')}
                      className="px-6 py-3 rounded-2xl bg-white text-[#0B1427] font-bold text-xs sm:text-sm hover:bg-[#B7E4F7] transition-all shadow-lg flex items-center gap-2"
                    >
                      <PlayCircle className="w-4 h-4" />
                      <span>ادامه یادگیری فصل فعال</span>
                    </button>
                    <button 
                      onClick={() => setActiveTab('challenges')}
                      className="px-6 py-3 rounded-2xl bg-[#1E293B] text-white font-bold text-xs sm:text-sm hover:bg-[#B7E4F7]/20 border border-[#B7E4F7]/40 transition-all flex items-center gap-2"
                    >
                      <Trophy className="w-4 h-4 text-amber-400" />
                      <span>چالش‌های روزانه</span>
                    </button>
                  </div>
                </div>

                <div className="relative flex-shrink-0 w-44 h-44 sm:w-56 sm:h-56 rounded-3xl overflow-hidden border-2 border-[#B7E4F7]/40 shadow-2xl bg-[#0B1427]">
                  <img 
                    src="/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg" 
                    alt="Education & AI" 
                    className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1427] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-3 right-3 left-3 text-center">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-xl bg-[#0B1427]/80 text-[#B7E4F7] backdrop-blur-md border border-[#B7E4F7]/30">
                      سطح مبتکر هوش مصنوعی
                    </span>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'درس‌های تکمیل شده', value: `${user.completedLessons.length} درس`, icon: BookOpen, color: 'text-sky-300' },
                  { label: 'امتیاز کل (XP)', value: `${user.xp} XP`, icon: Zap, color: 'text-emerald-400' },
                  { label: 'الماس‌های پاداش', value: `${user.gems} الماس`, icon: Sparkles, color: 'text-amber-300' },
                  { label: 'روزهای یادگیری پیاپی', value: `${user.streak} روز`, icon: Flame, color: 'text-orange-400' },
                ].map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <div key={i} className="p-4 rounded-3xl bg-[#1E293B]/80 border border-[#B7E4F7]/20 shadow-lg space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-neutral-400">{stat.label}</span>
                        <Icon className={`w-5 h-5 ${stat.color}`} />
                      </div>
                      <div className="text-xl sm:text-2xl font-black text-white">{stat.value}</div>
                    </div>
                  );
                })}
              </div>

              {/* Active Chapters Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-[#B7E4F7]" />
                    <span>فصل‌های آموزشی آکادمی نوا</span>
                  </h3>
                  <button 
                    onClick={() => setActiveTab('chapters')}
                    className="text-xs font-bold text-[#B7E4F7] hover:underline flex items-center gap-1"
                  >
                    <span>مشاهده همه فصل‌ها</span>
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {MOCK_CHAPTERS.slice(0, 2).map((chapter) => {
                    const isUnlocked = user.unlockedChapters.includes(chapter.id);
                    return (
                      <div 
                        key={chapter.id}
                        className="rounded-3xl bg-[#1E293B]/80 border border-[#B7E4F7]/30 overflow-hidden shadow-xl flex flex-col justify-between transition-all hover:border-[#B7E4F7]"
                      >
                        <div className="relative h-40 overflow-hidden">
                          <img src={chapter.image} alt={chapter.title} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B] via-transparent to-transparent" />
                          <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold bg-[#0B1427]/80 text-[#B7E4F7] backdrop-blur-md border border-[#B7E4F7]/30">
                            {chapter.badge}
                          </span>
                        </div>
                        <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                          <div>
                            <h4 className="font-extrabold text-base text-white mb-1">{chapter.title}</h4>
                            <p className="text-xs text-neutral-300 leading-relaxed">{chapter.description}</p>
                          </div>
                          <div className="pt-2 flex items-center justify-between">
                            <span className="text-xs text-neutral-400">{chapter.lessons.length} درس ویدیویی</span>
                            <button
                              onClick={() => {
                                setSelectedChapter(chapter);
                                setActiveTab('chapters');
                              }}
                              className="px-4 py-2 rounded-xl bg-white text-[#0B1427] font-bold text-xs hover:bg-[#B7E4F7] transition-all flex items-center gap-1.5"
                            >
                              <span>شروع یادگیری</span>
                              <ChevronLeft className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* NovaBot interactive section on dashboard */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <div className="p-6 rounded-3xl bg-[#1E293B]/80 border border-[#B7E4F7]/30 shadow-xl space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#B7E4F7] to-white text-[#0B1427] flex items-center justify-center text-2xl shadow-lg">🤖</div>
                      <div>
                        <h3 className="font-extrabold text-base text-white">پرسش از ربو (معلم هوشمند)</h3>
                        <p className="text-xs text-[#B7E4F7]">هر مفهومی رو که متوجه نشدی اینجا بپرس</p>
                      </div>
                    </div>
                    <NovaBot initialMessage="سلام! من ربو هستم. درباره هوش مصنوعی، ربات‌ها یا تکالیفت سوالی داری بپرس!" />
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-[#1E293B]/80 border border-[#B7E4F7]/30 shadow-xl flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-extrabold text-base text-white mb-2 flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-amber-400" />
                      <span>چالش فعال هفته</span>
                    </h3>
                    <div className="p-4 rounded-2xl bg-[#0B1427] border border-[#B7E4F7]/30 space-y-2">
                      <h4 className="font-bold text-sm text-[#B7E4F7]">{MOCK_CHALLENGES[1].title}</h4>
                      <p className="text-xs text-neutral-300">{MOCK_CHALLENGES[1].description}</p>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[11px] text-emerald-400 font-bold">پاداش: {MOCK_CHALLENGES[1].xp} XP</span>
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300">{MOCK_CHALLENGES[1].difficulty}</span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab('challenges')}
                    className="w-full py-3 rounded-2xl bg-white text-[#0B1427] font-bold text-xs hover:bg-[#B7E4F7] transition-all"
                  >
                    مشاهده همه چالش‌ها
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* 2. CHAPTERS & LESSONS VIEW */}
          {activeTab === 'chapters' && (
            <div className="space-y-6">
              {!selectedChapter ? (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-white">فصل‌های آموزشی آکادمی هوش مصنوعی</h2>
                    <p className="text-xs sm:text-sm text-neutral-300 mt-1">از مبانی پایه تا ساخت ربات و ایجنت‌های هوشمند بدون نیاز به کدنویسی پیچیده.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {MOCK_CHAPTERS.map((chapter) => {
                      const isUnlocked = user.unlockedChapters.includes(chapter.id) || chapter.isFree;
                      return (
                        <div 
                          key={chapter.id}
                          className="rounded-3xl bg-[#1E293B]/80 border border-[#B7E4F7]/30 overflow-hidden shadow-xl flex flex-col justify-between transition-all hover:border-[#B7E4F7]"
                        >
                          <div className="relative h-48 overflow-hidden">
                            <img src={chapter.image} alt={chapter.title} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B] via-transparent to-transparent" />
                            <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold bg-[#0B1427]/80 text-[#B7E4F7] backdrop-blur-md border border-[#B7E4F7]/30">
                              {chapter.badge}
                            </span>
                            {!isUnlocked && (
                              <div className="absolute inset-0 bg-[#0B1427]/70 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center">
                                <Lock className="w-10 h-10 text-[#B7E4F7] mb-2" />
                                <p className="text-xs font-bold text-white mb-3">این فصل قفل است</p>
                                <button
                                  onClick={() => handleUnlockChapter(chapter)}
                                  className="px-4 py-2 rounded-xl bg-[#B7E4F7] text-[#0B1427] font-bold text-xs hover:bg-white transition-all shadow-lg flex items-center gap-1.5"
                                >
                                  <span>باز کردن با ۵۰ الماس 💎</span>
                                </button>
                              </div>
                            )}
                          </div>

                          <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                            <div className="space-y-2">
                              <h3 className="font-extrabold text-base sm:text-lg text-white">{chapter.title}</h3>
                              <p className="text-xs text-neutral-300 leading-relaxed">{chapter.description}</p>
                            </div>

                            <div className="pt-2 flex items-center justify-between border-t border-[#B7E4F7]/20">
                              <span className="text-xs text-[#B7E4F7] font-bold">{chapter.lessons.length} درس ویدیویی</span>
                              <button
                                onClick={() => {
                                  if (isUnlocked) {
                                    setSelectedChapter(chapter);
                                    setActiveLesson(chapter.lessons[0]);
                                  } else {
                                    showToast('لطفاً ابتدا این فصل را با الماس باز کنید.');
                                  }
                                }}
                                className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 ${
                                  isUnlocked 
                                    ? 'bg-white text-[#0B1427] hover:bg-[#B7E4F7]' 
                                    : 'bg-[#1E293B] text-neutral-400 border border-[#B7E4F7]/20'
                                }`}
                              >
                                <span>{isUnlocked ? 'ورود به فصل' : 'قفل شده'}</span>
                                <ChevronLeft className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* Chapter Detail & Lesson Viewer */
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => {
                        setSelectedChapter(null);
                        setActiveLesson(null);
                      }}
                      className="px-4 py-2 rounded-xl bg-[#1E293B] border border-[#B7E4F7]/30 text-xs font-bold text-[#B7E4F7] hover:bg-[#B7E4F7]/20 transition-all flex items-center gap-2"
                    >
                      <ArrowRight className="w-4 h-4" />
                      <span>بازگشت به همه فصل‌ها</span>
                    </button>
                    <h2 className="text-lg font-extrabold text-white">{selectedChapter.title}</h2>
                  </div>

                  {activeLesson && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <div className="lg:col-span-8 space-y-4">
                        {/* Video Player Mock */}
                        <div className="relative rounded-3xl overflow-hidden bg-black aspect-video border border-[#B7E4F7]/30 shadow-2xl flex flex-col items-center justify-center">
                          <video 
                            key={activeLesson.id}
                            controls 
                            className="w-full h-full object-cover"
                            poster={selectedChapter.image}
                          >
                            <source src={activeLesson.videoUrl} type="video/mp4" />
                            مرورگر شما از پخش ویدیو پشتیبانی نمی‌کند.
                          </video>
                        </div>

                        {/* Lesson Info */}
                        <div className="p-6 rounded-3xl bg-[#1E293B]/80 border border-[#B7E4F7]/30 shadow-xl space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#B7E4F7]/20 text-[#B7E4F7] border border-[#B7E4F7]/30">
                              مدت زمان: {activeLesson.duration}
                            </span>
                            <button
                              onClick={() => handleCompleteLesson(activeLesson)}
                              className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 ${
                                user.completedLessons.includes(activeLesson.id)
                                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                  : 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg'
                              }`}
                            >
                              <CheckCircle2 className="w-4 h-4" />
                              <span>{user.completedLessons.includes(activeLesson.id) ? 'درس تکمیل شده ✓' : `تکمیل درس (+${activeLesson.xpReward} XP)`}</span>
                            </button>
                          </div>
                          <h3 className="text-xl font-extrabold text-white">{activeLesson.title}</h3>
                          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">{activeLesson.summary}</p>
                        </div>
                      </div>

                      {/* Lesson Playlist Sidebar */}
                      <div className="lg:col-span-4 space-y-4">
                        <div className="p-5 rounded-3xl bg-[#1E293B]/80 border border-[#B7E4F7]/30 shadow-xl space-y-3">
                          <h4 className="font-extrabold text-sm text-white border-b border-[#B7E4F7]/20 pb-3">درس‌های این فصل</h4>
                          <div className="space-y-2">
                            {selectedChapter.lessons.map((lesson, idx) => {
                              const isCurrent = activeLesson.id === lesson.id;
                              const isCompleted = user.completedLessons.includes(lesson.id);
                              return (
                                <button
                                  key={lesson.id}
                                  onClick={() => setActiveLesson(lesson)}
                                  className={`w-full text-right p-3 rounded-2xl flex items-center gap-3 transition-all ${
                                    isCurrent 
                                      ? 'bg-white text-[#0B1427] font-bold shadow-md' 
                                      : 'bg-[#0B1427] text-white hover:bg-[#B7E4F7]/10'
                                  }`}
                                >
                                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                                    isCompleted 
                                      ? 'bg-emerald-500 text-white' 
                                      : isCurrent ? 'bg-[#0B1427] text-white' : 'bg-[#B7E4F7]/20 text-[#B7E4F7]'
                                  }`}>
                                    {isCompleted ? '✓' : idx + 1}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-xs font-bold truncate">{lesson.title}</p>
                                    <span className={`text-[10px] ${isCurrent ? 'text-neutral-600' : 'text-neutral-400'}`}>{lesson.duration}</span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* 3. QUIZZES & AWARDS VIEW */}
          {activeTab === 'quizzes' && (
            <div className="space-y-6">
              {!activeQuiz ? (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-white">آزمون‌های هوش مصنوعی نوا</h2>
                    <p className="text-xs sm:text-sm text-neutral-300 mt-1">اطلاعات خود را بسنجید و با پاسخ درست به سوالات، الماس و امتیاز بگیرید.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {Object.values(MOCK_QUIZZES).map((quiz) => {
                      const isPassed = user.completedQuizzes.includes(quiz.id);
                      return (
                        <div key={quiz.id} className="p-6 rounded-3xl bg-[#1E293B]/80 border border-[#B7E4F7]/30 shadow-xl space-y-4 flex flex-col justify-between">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#B7E4F7]/20 text-[#B7E4F7] border border-[#B7E4F7]/30">
                                فصل {quiz.chapterId}
                              </span>
                              {isPassed && (
                                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                                  قبول شده ✓
                                </span>
                              )}
                            </div>
                            <h3 className="font-extrabold text-base text-white">{quiz.title}</h3>
                            <p className="text-xs text-neutral-300">شامل {quiz.questions.length} سوال چهارگزینه‌ای جذاب</p>
                          </div>

                          <button
                            onClick={() => {
                              setActiveQuiz(quiz);
                              setQuizAnswers({});
                              setQuizSubmitted(false);
                            }}
                            className="w-full py-3 rounded-2xl bg-white text-[#0B1427] font-bold text-xs hover:bg-[#B7E4F7] transition-all shadow-lg flex items-center justify-center gap-2"
                          >
                            <Award className="w-4 h-4 text-amber-600" />
                            <span>{isPassed ? 'مجدد آزمون دادن' : 'شروع آزمون'}</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* Active Quiz Runner */
                <div className="p-6 sm:p-8 rounded-3xl bg-[#1E293B]/80 border border-[#B7E4F7]/30 shadow-xl space-y-6">
                  <div className="flex items-center justify-between border-b border-[#B7E4F7]/20 pb-4">
                    <button
                      onClick={() => setActiveQuiz(null)}
                      className="px-4 py-2 rounded-xl bg-[#0B1427] border border-[#B7E4F7]/30 text-xs font-bold text-[#B7E4F7] hover:bg-[#B7E4F7]/20 transition-all flex items-center gap-2"
                    >
                      <ArrowRight className="w-4 h-4" />
                      <span>بازگشت به آزمون‌ها</span>
                    </button>
                    <h2 className="text-lg font-extrabold text-white">{activeQuiz.title}</h2>
                  </div>

                  {!quizSubmitted ? (
                    <div className="space-y-8">
                      {activeQuiz.questions.map((q, qIndex) => (
                        <div key={q.id} className="p-5 rounded-2xl bg-[#0B1427] border border-[#B7E4F7]/20 space-y-3">
                          <h4 className="font-bold text-sm sm:text-base text-white">
                            {qIndex + 1}. {q.question}
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {q.options.map((opt, optIndex) => {
                              const isSelected = quizAnswers[q.id] === optIndex;
                              return (
                                <button
                                  key={optIndex}
                                  onClick={() => setQuizAnswers(prev => ({ ...prev, [q.id]: optIndex }))}
                                  className={`p-3.5 rounded-xl text-xs sm:text-sm text-right font-medium transition-all border ${
                                    isSelected 
                                      ? 'bg-white text-[#0B1427] font-bold border-white shadow-md' 
                                      : 'bg-[#1E293B] text-neutral-200 border-[#B7E4F7]/20 hover:border-[#B7E4F7]/60'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}

                      <button
                        onClick={() => handleQuizSubmit(activeQuiz)}
                        className="w-full py-3.5 rounded-2xl bg-emerald-500 text-white font-bold text-sm hover:bg-emerald-600 transition-all shadow-xl flex items-center justify-center gap-2"
                      >
                        <Check className="w-5 h-5" />
                        <span>ثبت و بررسی پاسخ‌ها</span>
                      </button>
                    </div>
                  ) : (
                    /* Quiz Result */
                    <div className="text-center space-y-6 py-8">
                      <div className="w-20 h-20 mx-auto rounded-3xl bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center text-3xl">
                        🏆
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-2xl font-extrabold text-white">نتیجه آزمون: {quizScore}٪</h3>
                        <p className="text-xs sm:text-sm text-neutral-300">
                          {quizScore >= 70 ? 'عالی بود! شما با موفقیت این آزمون را پشت سر گذاشتید.' : 'تلاش خوبی بود! درس‌ها را دوباره مرور کنید و مجدد امتحان کنید.'}
                        </p>
                      </div>
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() => {
                            setQuizSubmitted(false);
                            setQuizAnswers({});
                          }}
                          className="px-6 py-3 rounded-2xl bg-[#1E293B] border border-[#B7E4F7]/30 text-white font-bold text-xs hover:bg-[#B7E4F7]/20 transition-all"
                        >
                          تلاش مجدد
                        </button>
                        <button
                          onClick={() => setActiveQuiz(null)}
                          className="px-6 py-3 rounded-2xl bg-white text-[#0B1427] font-bold text-xs hover:bg-[#B7E4F7] transition-all shadow-lg"
                        >
                          بازگشت به آزمون‌ها
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* 4. CHALLENGES HUB */}
          {activeTab === 'challenges' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">چالش‌های عملی هوش مصنوعی</h2>
                <p className="text-xs sm:text-sm text-neutral-300 mt-1">با انجام کارهای خلاقانه در خانه و دنیای دیجیتال، امتیاز ویژه و جایزه بگیرید.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {MOCK_CHALLENGES.map((challenge) => {
                  const [isDone, setIsDone] = useState(challenge.completed);
                  return (
                    <div key={challenge.id} className="p-6 rounded-3xl bg-[#1E293B]/85 border border-[#B7E4F7]/30 shadow-xl space-y-4 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#0B1427] text-[#B7E4F7] border border-[#B7E4F7]/30">
                            {challenge.category}
                          </span>
                          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300">
                            {challenge.difficulty}
                          </span>
                        </div>
                        <h3 className="font-extrabold text-base text-white">{challenge.title}</h3>
                        <p className="text-xs text-neutral-300 leading-relaxed">{challenge.description}</p>
                      </div>

                      <div className="pt-2 flex items-center justify-between border-t border-[#B7E4F7]/20">
                        <span className="text-xs font-bold text-emerald-400">+{challenge.xp} XP</span>
                        <button
                          onClick={() => {
                            if (!isDone) {
                              setIsDone(true);
                              setUser(prev => ({ ...prev, xp: prev.xp + challenge.xp, gems: prev.gems + 15 }));
                              showToast(`چالش «${challenge.title}» انجام شد! (+${challenge.xp} XP و ۱۵ الماس)`);
                            } else {
                              showToast('این چالش قبلاً تکمیل شده است.');
                            }
                          }}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                            isDone 
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                              : 'bg-white text-[#0B1427] hover:bg-[#B7E4F7]'
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{isDone ? 'تکمیل شده ✓' : 'انجام دادم'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 5. LEADERBOARD VIEW */}
          {activeTab === 'leaderboard' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">جدول قهرمانان آکادمی نوا</h2>
                <p className="text-xs sm:text-sm text-neutral-300 mt-1">برترین دانش‌آموزان هفته بر اساس امتیاز XP و یادگیری منظم.</p>
              </div>

              <div className="p-6 rounded-3xl bg-[#1E293B]/80 border border-[#B7E4F7]/30 shadow-xl space-y-4">
                {MOCK_LEADERBOARD.map((item, index) => (
                  <div 
                    key={item.id}
                    className={`p-4 rounded-2xl flex items-center justify-between transition-all border ${
                      item.isCurrentUser 
                        ? 'bg-white text-[#0B1427] border-white font-bold shadow-lg scale-[1.01]' 
                        : 'bg-[#0B1427] text-white border-[#B7E4F7]/20'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm ${
                        index === 0 ? 'bg-amber-400 text-[#0B1427]' : index === 1 ? 'bg-slate-300 text-[#0B1427]' : index === 2 ? 'bg-amber-700 text-white' : 'bg-[#1E293B] text-[#B7E4F7]'
                      }`}>
                        {index + 1}
                      </div>
                      <div className="w-10 h-10 rounded-2xl bg-[#B7E4F7]/20 flex items-center justify-center text-xl">
                        {item.avatar}
                      </div>
                      <div>
                        <h4 className="font-extrabold text-sm sm:text-base">{item.name}</h4>
                        {item.isCurrentUser && <span className={`text-[10px] ${item.isCurrentUser ? 'text-neutral-600' : 'text-[#B7E4F7]'}`}>شما</span>}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs sm:text-sm font-black ${item.isCurrentUser ? 'text-[#0B1427]' : 'text-emerald-400'}`}>
                        {item.xp} XP
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. PARENT DASHBOARD & REPORT */}
          {activeTab === 'parent' && (
            <div className="space-y-6">
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#1E293B] via-[#0B1427] to-[#1E293B] border border-[#B7E4F7]/30 shadow-2xl space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#B7E4F7]/20 flex items-center justify-center text-2xl text-[#B7E4F7]">
                    🛡️
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold text-white">پنل گزارش و نظارت والدین</h2>
                    <p className="text-xs text-[#B7E4F7]">گزارش پیشرفت تحصیلی و فعالیت‌های هوش مصنوعی فرزند شما ({user.firstName} {user.lastName})</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-6 rounded-3xl bg-[#1E293B]/80 border border-[#B7E4F7]/30 shadow-xl space-y-2">
                  <span className="text-xs text-neutral-400">شماره موبایل والدین</span>
                  <div className="text-lg font-black text-white" dir="ltr">{user.parentPhone}</div>
                  <span className="text-[10px] text-emerald-400">تایید شده و فعال ✓</span>
                </div>
                <div className="p-6 rounded-3xl bg-[#1E293B]/80 border border-[#B7E4F7]/30 shadow-xl space-y-2">
                  <span className="text-xs text-neutral-400">سن دانش‌آموز</span>
                  <div className="text-lg font-black text-white">{user.age} سال</div>
                  <span className="text-[10px] text-[#B7E4F7]">سطح: {user.aiExperience === 'beginner' ? 'مبتدی' : 'پیشرفته'}</span>
                </div>
                <div className="p-6 rounded-3xl bg-[#1E293B]/80 border border-[#B7E4F7]/30 shadow-xl space-y-2">
                  <span className="text-xs text-neutral-400">کل درس‌های گذرانده</span>
                  <div className="text-lg font-black text-white">{user.completedLessons.length} درس</div>
                  <span className="text-[10px] text-amber-300">مجموع امتیاز: {user.xp} XP</span>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-[#1E293B]/80 border border-[#B7E4F7]/30 shadow-xl space-y-4">
                <h3 className="font-extrabold text-base text-white">توصیه‌های تربیتی و آموزشی هوش مصنوعی برای والدین</h3>
                <div className="space-y-3">
                  <div className="p-4 rounded-2xl bg-[#0B1427] border border-[#B7E4F7]/20 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    🌟 فرزند شما علاقه زیادی به مباحث چت‌بات‌ها و پرامپت‌نویسی نشان داده است. پیشنهاد می‌شود در انجام چالش‌های تصویری فصل ۳ با او همراه شوید.
                  </div>
                  <div className="p-4 rounded-2xl bg-[#0B1427] border border-[#B7E4F7]/20 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    ⏱️ میانگین زمان مطالعه روزانه: ۲۵ دقیقه. استمرار یادگیری ({user.streak} روز پیاپی) بسیار عالی است!
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 7. PROFILE & SHOP VIEW */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="p-6 sm:p-8 rounded-3xl bg-[#1E293B]/80 border border-[#B7E4F7]/30 shadow-xl space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#B7E4F7] to-white text-[#0B1427] flex items-center justify-center text-4xl shadow-xl">
                    {user.avatar}
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold text-white">{user.firstName} {user.lastName}</h2>
                    <p className="text-xs text-[#B7E4F7] mt-0.5">دانش‌آموز آکادمی هوش مصنوعی نوا</p>
                    <div className="flex gap-2 mt-2">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300">{user.xp} XP</span>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300">{user.gems} الماس</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#B7E4F7]/20">
                  <div className="space-y-1.5">
                    <label className="text-xs text-neutral-400">انتخاب آواتارک</label>
                    <div className="flex gap-2">
                      {['🚀', '🤖', '🌟', '⚡', '🐱', '🎨'].map(em => (
                        <button
                          key={em}
                          onClick={() => {
                            setUser(prev => ({ ...prev, avatar: em }));
                            showToast('آواتار شما تغییر کرد!');
                          }}
                          className={`w-10 h-10 rounded-xl text-xl flex items-center justify-center transition-all border ${
                            user.avatar === em ? 'bg-white text-[#0B1427] border-white scale-110 shadow-md' : 'bg-[#0B1427] border-[#B7E4F7]/30 hover:border-[#B7E4F7]'
                          }`}
                        >
                          {em}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-neutral-400">کسب الماس با کد هدیه یا دعوت دوستان</label>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        placeholder="مثلا NOVA-AI-2025" 
                        className="flex-1 px-4 py-2 rounded-xl bg-[#0B1427] border border-[#B7E4F7]/30 text-xs text-white focus:outline-none focus:border-[#B7E4F7]"
                      />
                      <button 
                        onClick={() => {
                          setUser(prev => ({ ...prev, gems: prev.gems + 50 }));
                          showToast('کد هدیه تایید شد! +۵۰ الماس اضافه شد 💎');
                        }}
                        className="px-4 py-2 rounded-xl bg-white text-[#0B1427] font-bold text-xs hover:bg-[#B7E4F7] transition-all"
                      >
                        اعمال کد
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* Footer */}
      <footer className="mt-12 border-t border-[#B7E4F7]/20 py-8 bg-[#0B1427] text-center text-xs text-[#B7E4F7]/70">
        <p>© ۱۴۰۴ آکادمی هوش مصنوعی نوا (Nova AI Academy). تمامی حقوق محفوظ است.</p>
        <p className="mt-1">آموزش نسل آینده کودکان و نوجوانان برای دنیای هوش مصنوعی.</p>
      </footer>
    </div>
  );
}
