import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart3, Dumbbell, Salad, Brain, PieChart as PieChartIcon, Award,
  Download, Share2,
} from 'lucide-react';
import GhostButton from './ui/GhostButton';
import WorkoutGenerator from './WorkoutGenerator';
import CalorieTracker from './CalorieTracker';
import MotivationCoach from './MotivationCoach';
import Analytics from './Analytics';
import Gamification from './Gamification';
import Trackers from './Trackers';
import DailyLog from './DailyLog';
import MealSuggestions from './MealSuggestions';
import { useTheme } from '../hooks/useTheme';
import { COLORS, COLORS_LIGHT } from '../utils/constants';

const TABS = [
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'workouts', label: 'Workouts', icon: Dumbbell },
  { id: 'nutrition', label: 'Nutrition', icon: Salad },
  { id: 'coach', label: 'Coach', icon: Brain },
  { id: 'analytics', label: 'Analytics', icon: PieChartIcon },
  { id: 'gamify', label: 'Rewards', icon: Award },
];

export default function Dashboard({
  profile, report, onExport, onShare,
  xp, level, streak, badges,
  onActivityComplete, onWorkoutComplete,
  aiCoachTips = [],
}) {
  const [tab, setTab] = useState('overview');
  const [water, setWater] = useState(profile.water);
  const [sleep, setSleep] = useState(profile.sleep);
  const [mood, setMood] = useState('good');
  const [challenges, setChallenges] = useState({
    daily: [
      { id: 'd1', label: 'Drink 2L water', xp: 20, done: false },
      { id: 'd2', label: 'Walk 10,000 steps', xp: 30, done: true },
      { id: 'd3', label: 'Complete 20 min cardio', xp: 40, done: false },
    ],
    weekly: [
      { id: 'w1', label: '3 strength sessions', xp: 100, done: false },
      { id: 'w2', label: 'Log meals 5 days', xp: 80, done: true },
      { id: 'w3', label: 'Hit sleep goal 4 nights', xp: 60, done: false },
    ],
  });
  const tabsRef = useRef(null);
  const { dark } = useTheme();
  const colors = dark ? COLORS : COLORS_LIGHT;

  useEffect(() => {
    const el = tabsRef.current;
    if (!el) return;
    const active = el.querySelector('[data-active="true"]');
    if (active) {
      active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [tab]);

  const toggleChallenge = (group, id) =>
    setChallenges((c) => ({
      ...c,
      [group]: c[group].map((x) => (x.id === id ? { ...x, done: !x.done } : x)),
    }));

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8 gap-3 sm:gap-4">
        <div className="min-w-0">
          <h2 className="text-xl sm:text-2xl font-bold truncate" style={{ fontFamily: "'Space Grotesk', sans-serif", color: colors.text }}>
            Welcome back, {profile.name || 'there'}
          </h2>
          <p className="text-xs sm:text-sm" style={{ color: colors.muted }}>Here&apos;s your fitness command center</p>
        </div>
        <div className="flex gap-2 shrink-0">
          <GhostButton onClick={onExport} icon={Download} className="!px-3 sm:!px-4 !py-2 text-xs sm:text-sm">Export</GhostButton>
          <GhostButton onClick={onShare} icon={Share2} className="!px-3 sm:!px-4 !py-2 text-xs sm:text-sm">Share</GhostButton>
        </div>
      </div>

      <div
        ref={tabsRef}
        className="flex gap-1 sm:gap-2 mb-6 sm:mb-8 overflow-x-auto pb-1 scrollbar-thin -mx-4 sm:mx-0 px-4 sm:px-0 touch-pan-x"
        style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            data-active={tab === t.id}
            onClick={() => setTab(t.id)}
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-colors shrink-0"
            style={{
              background: tab === t.id ? 'rgba(57,255,20,0.1)' : 'transparent',
              color: tab === t.id ? colors.neon : colors.muted,
              border: `1px solid ${tab === t.id ? colors.neon : 'transparent'}`,
              fontFamily: "'Inter', sans-serif",
              scrollSnapAlign: tab === 'workouts' || tab === 'coach' ? 'center' : 'start',
            }}
          >
            <t.icon size={14} className="sm:w-[16px] sm:h-[16px]" />
            <span className="hidden xs:inline">{t.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
          {tab === 'overview' && (
            <div className="space-y-4 sm:space-y-6">
              <DailyLog onCompleteActivity={onActivityComplete} />
              <Trackers water={water} setWater={setWater} sleep={sleep} setSleep={setSleep} mood={mood} setMood={setMood} />
              <Analytics profile={profile} weeks={report.weeks} />
            </div>
          )}
          {tab === 'workouts' && <WorkoutGenerator profile={profile} onComplete={onWorkoutComplete} />}
          {tab === 'nutrition' && (
            <div className="space-y-4 sm:space-y-6">
              <CalorieTracker calorieTarget={report.calorieTarget} />
              <MealSuggestions goal={profile.goal} />
            </div>
          )}
          {tab === 'coach' && <MotivationCoach streak={streak} badges={badges} profile={profile} aiCoachTips={aiCoachTips} />}
          {tab === 'analytics' && <Analytics profile={profile} weeks={report.weeks} />}
          {tab === 'gamify' && <Gamification xp={xp} level={level} challenges={challenges} toggleChallenge={toggleChallenge} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
