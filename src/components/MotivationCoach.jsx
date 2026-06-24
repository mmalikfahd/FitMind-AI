import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Flame, Target, ChevronRight, Footprints, Trophy, Droplets, Sun, Sparkles } from 'lucide-react';
import GlassCard from './ui/GlassCard';
import SectionLabel from './ui/SectionLabel';
import StatNumber from './ui/StatNumber';
import { useTheme } from '../hooks/useTheme';
import { COLORS, COLORS_LIGHT, MOTIVATION_MESSAGES, BADGES } from '../utils/constants';
import { generateAICoachMessage } from '../services/aiService';

const ICON_MAP = { Footprints, Flame, Trophy, Droplets, Sun, Target };

export default function MotivationCoach({ streak, badges, profile, aiCoachTips = [] }) {
  const [msgIdx, setMsgIdx] = useState(0);
  const [aiMessage, setAiMessage] = useState(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const { dark } = useTheme();
  const colors = dark ? COLORS : COLORS_LIGHT;

  const nextMessage = useCallback(() => {
    setMsgIdx((i) => (i + 1) % MOTIVATION_MESSAGES.length);
    if (profile) {
      setLoadingAi(true);
      generateAICoachMessage(profile, streak, 'completed daily activities').then((msg) => {
        if (msg) setAiMessage(msg);
        setLoadingAi(false);
      });
    }
  }, [profile, streak]);

  const displayMessage = aiMessage || MOTIVATION_MESSAGES[msgIdx];

  return (
    <div className="w-full space-y-4 sm:space-y-5">
      <div>
        <SectionLabel>AI Motivation Coach</SectionLabel>
        <h3 className="text-xl sm:text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif", color: colors.text }}>
          Your daily nudge
        </h3>
      </div>

      <GlassCard className="p-4 sm:p-6 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-32 h-32 sm:w-40 sm:h-40 rounded-full opacity-10 blur-2xl pointer-events-none" style={{ background: colors.neon }} />
        <div className="flex items-start gap-3 sm:gap-4 relative">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(57,255,20,0.12)' }}>
            <Bot size={18} className="sm:w-[22px] sm:h-[22px]" style={{ color: colors.neon }} />
          </div>
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.p
                key={msgIdx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="text-base sm:text-lg leading-snug"
                style={{ color: colors.text, fontFamily: "'Space Grotesk', sans-serif" }}
              >
                &ldquo;{displayMessage}&rdquo;
              </motion.p>
            </AnimatePresence>
            <div className="flex items-center gap-3 mt-3">
              <button onClick={nextMessage} className="text-[10px] sm:text-xs inline-flex items-center gap-1" style={{ color: colors.blue }}>
                New message <ChevronRight size={12} className="sm:w-[14px]" />
              </button>
              {loadingAi && (
                <span className="text-[10px] flex items-center gap-1" style={{ color: colors.muted }}>
                  <Sparkles size={10} /> AI...
                </span>
              )}
              {aiMessage && !loadingAi && (
                <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: 'rgba(57,255,20,0.12)', color: colors.neon }}>
                  AI
                </span>
              )}
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <GlassCard className="p-4 sm:p-6">
          <SectionLabel>Streak</SectionLabel>
          <div className="flex items-center gap-3 mt-1">
            <Flame size={24} className="sm:w-[28px]" style={{ color: COLORS.warn }} />
            <StatNumber value={streak} suffix="days" color={COLORS.warn} size="text-2xl sm:text-3xl" />
          </div>
          <p className="text-[10px] sm:text-xs mt-2" style={{ color: colors.muted }}>Keep logging daily to grow your streak</p>
        </GlassCard>

        <GlassCard className="p-4 sm:p-6">
          <SectionLabel>Weekly Challenge</SectionLabel>
          <div className="flex items-center gap-3 mt-1">
            <Target size={18} className="sm:w-[22px]" style={{ color: colors.blue }} />
            <span className="text-xs sm:text-sm font-medium" style={{ color: colors.text }}>5 workouts this week</span>
          </div>
          <div className="h-1.5 sm:h-2 rounded-full overflow-hidden mt-3" style={{ background: 'rgba(255,255,255,0.08)' }}>
            <div className="h-full rounded-full" style={{ width: '60%', background: colors.blue }} />
          </div>
          <p className="text-[10px] sm:text-xs mt-2" style={{ color: colors.muted }}>3 of 5 complete</p>
        </GlassCard>
      </div>

      <GlassCard className="p-4 sm:p-6">
        <SectionLabel>Achievement Badges</SectionLabel>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4 mt-3">
          {BADGES.map((b) => {
            const IconComp = ICON_MAP[b.icon] || Trophy;
            const earned = badges.includes(b.id);
            return (
              <div key={b.id} className="flex flex-col items-center gap-1.5 sm:gap-2 text-center" title={b.desc}>
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center"
                  style={{
                    background: earned ? 'rgba(57,255,20,0.12)' : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${earned ? colors.neon : colors.border}`,
                  }}
                >
                  <IconComp size={18} className="sm:w-[22px] sm:h-[22px]" style={{ color: earned ? colors.neon : colors.muted, opacity: earned ? 1 : 0.4 }} />
                </div>
                <span className="text-[9px] sm:text-[10px] leading-tight" style={{ color: earned ? colors.text : colors.muted }}>{b.label}</span>
              </div>
            );
          })}
        </div>
      </GlassCard>
    </div>
  );
}
