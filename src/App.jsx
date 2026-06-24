import { useState, useMemo, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, Star, Bot } from 'lucide-react';
import { useTheme } from './hooks/useTheme';
import { useFonts } from './hooks/useFonts';
import { useLocalStorage } from './hooks/useLocalStorage';
import { COLORS, COLORS_LIGHT, DEMO_PROFILE } from './utils/constants';
import { calcTDEE, calcCalorieTarget, estimateWeeks } from './utils/calculations';
import Hero from './components/Hero';
import Assessment from './components/Assessment';
import Report from './components/Report';
import Dashboard from './components/Dashboard';
import AISettings from './components/AISettings';
import { hasApiKey, generateAIReport, generateAITip } from './services/aiService';

export default function App() {
  useFonts();
  const { dark, toggle: toggleTheme } = useTheme();
  const colors = dark ? COLORS : COLORS_LIGHT;
  const [screen, setScreen] = useState('hero');
  const [profile, setProfile] = useState(null);
  const [xp, setXp] = useLocalStorage('fitmind-xp', 640);
  const [streak, setStreak] = useLocalStorage('fitmind-streak', 4);
  const [badges, setBadges] = useLocalStorage('fitmind-badges', ['first-workout', 'streak-3']);
  const dashboardRef = useRef(null);

  const [aiSettingsOpen, setAiSettingsOpen] = useState(false);
  const [aiReport, setAiReport] = useState(null);
  const [aiCoachTips, setAiCoachTips] = useState([]);
  const level = Math.max(1, Math.floor(xp / 500) + 1);

  const reportData = useMemo(() => {
    if (!profile) return null;
    const tdee = calcTDEE(profile);
    const calorieTarget = Math.max(1200, Math.round(calcCalorieTarget(tdee, profile.goal)));
    const weeks = estimateWeeks(profile.weight, profile.targetWeight, profile.goal);
    return { calorieTarget, weeks };
  }, [profile]);

  const generateAIInsights = async (profileData) => {
    try {
      const [report, tip] = await Promise.allSettled([
        generateAIReport(profileData),
        generateAITip(profileData),
      ]);
      if (report.status === 'fulfilled' && report.value) {
        setAiReport(report.value);
      }
      if (tip.status === 'fulfilled' && tip.value) {
        setAiCoachTips([tip.value]);
      }
    } catch {}
  };

  const handleAssessmentComplete = (data) => {
    setProfile(data);
    setScreen('report');
    generateAIInsights(data);
  };

  const startDemo = () => {
    setProfile(DEMO_PROFILE);
    setScreen('report');
    generateAIInsights(DEMO_PROFILE);
  };

  const handleActivityComplete = (earnedXp) => {
    setXp((prev) => prev + earnedXp);
    setStreak((prev) => prev + 1);
    if (streak + 1 >= 7 && !badges.includes('streak-7')) {
      setBadges((prev) => [...prev, 'streak-7']);
    }
  };

  const handleWorkoutComplete = (calories) => {
    const earnedXp = Math.round(calories * 0.5);
    setXp((prev) => prev + earnedXp);
    if (!badges.includes('first-workout')) {
      setBadges((prev) => [...prev, 'first-workout']);
    }
  };

  const handleExport = () => {
    if (!dashboardRef.current) return;
    try {
      import('html2canvas').then((html2canvas) => {
        import('jspdf').then(({ default: jsPDF }) => {
          html2canvas.default(dashboardRef.current, {
            backgroundColor: colors.bg,
            scale: 2,
            useCORS: true,
          }).then((canvas) => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const imgWidth = 210;
            const pageHeight = 297;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            let heightLeft = imgHeight;
            let position = 0;
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
            while (heightLeft > 0) {
              position = heightLeft - imgHeight;
              pdf.addPage();
              pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
              heightLeft -= pageHeight;
            }
            pdf.save('FitMind_AI_Report.pdf');
          });
        });
      });
    } catch {
      window.print();
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'FitMind AI - My Progress',
          text: `I'm using FitMind AI to transform my body with AI-powered coaching! Check it out.`,
          url: window.location.href,
        });
      } catch {}
    } else {
      try {
        await navigator.clipboard.writeText(
          `I'm using FitMind AI to transform my body with AI-powered coaching! Join me at ${window.location.href}`
        );
        alert('Share link copied to clipboard!');
      } catch {}
    }
  };

  return (
    <div
      className="min-h-screen w-full"
      style={{
        background: colors.bg,
        backgroundImage: dark
          ? 'radial-gradient(circle at 20% 0%, rgba(57,255,20,0.06), transparent 40%), radial-gradient(circle at 80% 100%, rgba(0,163,255,0.06), transparent 40%)'
          : 'radial-gradient(circle at 20% 0%, rgba(57,255,20,0.03), transparent 40%), radial-gradient(circle at 80% 100%, rgba(0,163,255,0.03), transparent 40%)',
        fontFamily: "'Inter', sans-serif",
        color: colors.text,
        transition: 'background 0.3s ease',
      }}
    >
      <nav className="flex items-center justify-between px-3 sm:px-6 py-3 sm:py-5 max-w-6xl mx-auto gap-2">
        <button onClick={() => setScreen('hero')} className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${colors.neon}, ${colors.blue})` }}
          >
            <Activity size={14} className="sm:w-[18px]" color={dark ? '#06120A' : '#fff'} />
          </div>
          <span className="font-bold text-base sm:text-lg" style={{ fontFamily: "'Space Grotesk', sans-serif", color: colors.text }}>
            FitMind <span style={{ color: colors.neon }}>AI</span>
          </span>
        </button>
        <div className="flex items-center gap-1.5 sm:gap-3">
          {screen === 'dashboard' && profile && (
            <div className="hidden sm:flex items-center gap-2 text-xs sm:text-sm" style={{ color: colors.muted }}>
              <Star size={12} className="sm:w-[14px]" style={{ color: COLORS.warn }} />
              Lv.{level}
            </div>
          )}
          <button
            onClick={() => setAiSettingsOpen(true)}
            className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg border text-[10px] sm:text-xs transition-colors"
            style={{
              borderColor: hasApiKey() ? colors.neon : colors.border,
              color: hasApiKey() ? colors.neon : colors.muted,
              background: hasApiKey() ? 'rgba(57,255,20,0.08)' : 'transparent',
            }}
          >
            <Bot size={12} className="sm:w-[14px]" />
            <span className="hidden xs:inline">{hasApiKey() ? 'AI Active' : 'AI'}</span>
          </button>
          <div className="hidden xs:flex items-center gap-1 sm:gap-2 text-[10px] sm:text-xs" style={{ color: colors.muted, fontFamily: "'JetBrains Mono', monospace" }}>
            {xp} XP
          </div>
          <button
            onClick={toggleTheme}
            className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center border transition-colors"
            style={{
              borderColor: colors.border,
              background: dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
              color: colors.muted,
            }}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <span className="text-xs sm:text-base">{dark ? '\u2600' : '\uD83C\uDF19'}</span>
          </button>
        </div>
      </nav>

      <main className="px-3 sm:px-6 pb-16 sm:pb-20">
        <AnimatePresence mode="wait">
          {screen === 'hero' && (
            <motion.div key="hero" exit={{ opacity: 0 }}>
              <Hero onStart={() => setScreen('assessment')} onDemo={startDemo} />
            </motion.div>
          )}
          {screen === 'assessment' && (
            <motion.div key="assessment" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-8">
              <Assessment onComplete={handleAssessmentComplete} />
            </motion.div>
          )}
          {screen === 'report' && profile && (
            <motion.div key="report" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-8">
              <Report profile={profile} onContinue={() => setScreen('dashboard')} aiReport={aiReport} />
            </motion.div>
          )}
          {screen === 'dashboard' && profile && reportData && (
            <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-4">
              <div ref={dashboardRef}>
                <Dashboard
                  profile={profile}
                  report={reportData}
                  onExport={handleExport}
                  onShare={handleShare}
                  xp={xp}
                  level={level}
                  streak={streak}
                  badges={badges}
                  onActivityComplete={handleActivityComplete}
                  onWorkoutComplete={handleWorkoutComplete}
                  aiCoachTips={aiCoachTips}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <AISettings open={aiSettingsOpen} onClose={() => setAiSettingsOpen(false)} />
    </div>
  );
}
