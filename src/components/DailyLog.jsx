import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Dumbbell, Droplets, Moon, Salad, Footprints, Brain, Heart, Sun,
  ChevronDown, ChevronUp, Sparkles,
} from 'lucide-react';
import GlassCard from './ui/GlassCard';
import SectionLabel from './ui/SectionLabel';
import { useTheme } from '../hooks/useTheme';
import { COLORS, COLORS_LIGHT } from '../utils/constants';
import { useToast } from '../hooks/useToast';

const ACTIVITIES = [
  { id: 'workout', label: 'Completed a workout', icon: Dumbbell, xp: 50 },
  { id: 'water', label: 'Hit water goal (2.5L+)', icon: Droplets, xp: 20 },
  { id: 'sleep', label: 'Slept 7+ hours', icon: Moon, xp: 25 },
  { id: 'healthyMeal', label: 'Ate a healthy meal', icon: Salad, xp: 15 },
  { id: 'walk', label: 'Walked 10,000 steps', icon: Footprints, xp: 30 },
  { id: 'meditate', label: 'Meditated or stretched', icon: Brain, xp: 20 },
  { id: 'calorieGoal', label: 'Stayed within calorie goal', icon: Heart, xp: 35 },
  { id: 'morningRoutine', label: 'Morning routine done', icon: Sun, xp: 15 },
];

export default function DailyLog({ onCompleteActivity }) {
  const [expanded, setExpanded] = useState(true);
  const [todayLog, setTodayLog] = useState(() => {
    try {
      const saved = localStorage.getItem('fitmind-dailylog');
      const parsed = saved ? JSON.parse(saved) : {};
      return parsed[new Date().toDateString()] || [];
    } catch { return []; }
  });
  const [justCompleted, setJustCompleted] = useState(null);
  const { dark } = useTheme();
  const colors = dark ? COLORS : COLORS_LIGHT;
  const { addToast } = useToast();

  useEffect(() => {
    try {
      const saved = localStorage.getItem('fitmind-dailylog');
      const parsed = saved ? JSON.parse(saved) : {};
      parsed[new Date().toDateString()] = todayLog;
      localStorage.setItem('fitmind-dailylog', JSON.stringify(parsed));
    } catch {}
  }, [todayLog]);

  const toggleActivity = (id) => {
    setTodayLog((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      setJustCompleted(id);
      const activity = ACTIVITIES.find((a) => a.id === id);
      if (activity) {
        addToast(`+${activity.xp} XP \u2014 ${activity.label}`, 'success');
        if (onCompleteActivity) onCompleteActivity(activity.xp);
      }
      return [...prev, id];
    });
    setTimeout(() => setJustCompleted(null), 600);
  };

  const completedCount = todayLog.length;
  const totalCount = ACTIVITIES.length;
  const pct = Math.round((completedCount / totalCount) * 100);

  return (
    <GlassCard className="w-full p-4 sm:p-6">
      <button onClick={() => setExpanded(!expanded)} className="w-full flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(57,255,20,0.12)' }}>
            <Sparkles size={16} className="sm:w-[20px]" style={{ color: colors.neon }} />
          </div>
          <div className="text-left min-w-0">
            <SectionLabel>Daily Activity Log</SectionLabel>
            <span className="text-xs sm:text-sm font-medium" style={{ color: colors.text }}>{completedCount}/{totalCount} done</span>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="h-1.5 sm:h-2 w-16 sm:w-20 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
            <motion.div className="h-full rounded-full" style={{ background: pct === 100 ? colors.neon : colors.blue }} animate={{ width: `${pct}%` }} transition={{ duration: 0.5 }} />
          </div>
          {expanded ? <ChevronUp size={16} className="sm:w-[18px]" style={{ color: colors.muted }} /> : <ChevronDown size={16} className="sm:w-[18px]" style={{ color: colors.muted }} />}
        </div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 mt-3 sm:mt-4">
              {ACTIVITIES.map((activity) => {
                const done = todayLog.includes(activity.id);
                const justDid = justCompleted === activity.id;
                return (
                  <motion.button
                    key={activity.id}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => toggleActivity(activity.id)}
                    className={`flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-xl border text-left transition-all ${justDid ? 'ring-2' : ''}`}
                    style={{
                      borderColor: done ? colors.neon : colors.border,
                      background: done ? 'rgba(57,255,20,0.08)' : 'rgba(255,255,255,0.02)',
                      ringColor: colors.neon,
                    }}
                  >
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: done ? 'rgba(57,255,20,0.15)' : 'rgba(255,255,255,0.05)' }}>
                      <activity.icon size={14} className="sm:w-[16px]" style={{ color: done ? colors.neon : colors.muted, opacity: done ? 1 : 0.5 }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] sm:text-sm truncate" style={{ color: done ? colors.text : colors.muted, textDecoration: done ? 'line-through' : 'none' }}>
                        {activity.label}
                      </div>
                      <div className="text-[9px] sm:text-[10px]" style={{ color: colors.blue, fontFamily: "'JetBrains Mono', monospace" }}>+{activity.xp} XP</div>
                    </div>
                    <div className="w-[18px] h-[18px] sm:w-5 sm:h-5 rounded-full border flex items-center justify-center shrink-0" style={{ borderColor: done ? colors.neon : colors.border, background: done ? colors.neon : 'transparent' }}>
                      {done && <svg width="10" height="10" className="sm:w-[12px] sm:h-[12px]" viewBox="0 0 24 24" fill="none" stroke="#06120A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>}
                    </div>
                  </motion.button>
                );
              })}
            </div>
            {completedCount === totalCount && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-3 sm:mt-4 p-3 sm:p-4 rounded-xl text-center" style={{ background: 'rgba(57,255,20,0.08)', border: `1px solid ${colors.neon}` }}>
                <p className="text-xs sm:text-sm font-semibold" style={{ color: colors.neon }}>&#x1F3C6; All activities completed today!</p>
                <p className="text-[10px] sm:text-xs mt-0.5 sm:mt-1" style={{ color: colors.muted }}>Earned {ACTIVITIES.reduce((s, a) => s + a.xp, 0)} XP today</p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}
