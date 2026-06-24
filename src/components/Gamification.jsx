import { motion } from 'framer-motion';
import { Trophy, CheckCircle2 } from 'lucide-react';
import GlassCard from './ui/GlassCard';
import SectionLabel from './ui/SectionLabel';
import { useTheme } from '../hooks/useTheme';
import { COLORS, COLORS_LIGHT } from '../utils/constants';

export default function Gamification({ xp, level, challenges, toggleChallenge }) {
  const { dark } = useTheme();
  const colors = dark ? COLORS : COLORS_LIGHT;
  const xpForNext = level * 500;
  const xpPct = Math.min(100, Math.round((xp / xpForNext) * 100));

  return (
    <div className="w-full space-y-4 sm:space-y-5">
      <div>
        <SectionLabel>Gamification</SectionLabel>
        <h3 className="text-xl sm:text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif", color: colors.text }}>
          Level up your routine
        </h3>
      </div>

      <GlassCard className="p-4 sm:p-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Trophy size={16} className="sm:w-[18px]" style={{ color: colors.neon }} />
            <span className="text-xs sm:text-sm font-semibold" style={{ color: colors.text }}>Level {level}</span>
          </div>
          <span className="text-[10px] sm:text-xs" style={{ color: colors.muted, fontFamily: "'JetBrains Mono', monospace" }}>{xp} / {xpForNext} XP</span>
        </div>
        <div className="h-2 sm:h-3 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
          <motion.div
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${colors.neon}, ${colors.blue})` }}
            initial={{ width: 0 }}
            animate={{ width: `${xpPct}%` }}
          />
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <GlassCard className="p-4 sm:p-6">
          <SectionLabel>Daily Challenges</SectionLabel>
          <div className="space-y-2 mt-2">
            {challenges.daily.map((c) => (
              <ChallengeRow key={c.id} c={c} onToggle={() => toggleChallenge('daily', c.id)} colors={colors} />
            ))}
          </div>
        </GlassCard>
        <GlassCard className="p-4 sm:p-6">
          <SectionLabel>Weekly Missions</SectionLabel>
          <div className="space-y-2 mt-2">
            {challenges.weekly.map((c) => (
              <ChallengeRow key={c.id} c={c} onToggle={() => toggleChallenge('weekly', c.id)} colors={colors} />
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function ChallengeRow({ c, onToggle, colors }) {
  return (
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between p-2.5 sm:p-3 rounded-lg text-left"
      style={{ background: c.done ? 'rgba(57,255,20,0.08)' : 'rgba(255,255,255,0.03)' }}
    >
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <CheckCircle2 size={16} className="sm:w-[18px] shrink-0" style={{ color: c.done ? colors.neon : colors.muted }} />
        <span className="text-xs sm:text-sm truncate" style={{ color: c.done ? colors.text : colors.muted, textDecoration: c.done ? 'line-through' : 'none' }}>
          {c.label}
        </span>
      </div>
      <span className="text-[10px] sm:text-xs shrink-0 ml-2" style={{ color: colors.blue, fontFamily: "'JetBrains Mono', monospace" }}>+{c.xp}XP</span>
    </button>
  );
}
