import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Play } from 'lucide-react';
import PrimaryButton from './ui/PrimaryButton';
import GhostButton from './ui/GhostButton';
import { useTheme } from '../hooks/useTheme';
import { COLORS, COLORS_LIGHT } from '../utils/constants';

export default function Hero({ onStart, onDemo }) {
  const { dark } = useTheme();
  const colors = dark ? COLORS : COLORS_LIGHT;

  return (
    <div className="relative overflow-hidden">
      <div
        className="absolute -top-40 -left-40 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: colors.neon }}
      />
      <div
        className="absolute -bottom-40 -right-40 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ background: colors.blue }}
      />

      <div className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 pt-12 sm:pt-20 pb-16 sm:pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 rounded-full px-3 sm:px-4 py-1 sm:py-1.5 mb-6 sm:mb-8 border"
          style={{ borderColor: colors.border, background: dark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)' }}
        >
          <Sparkles size={12} className="sm:w-[14px] sm:h-[14px]" style={{ color: colors.neon }} />
          <span className="text-[10px] sm:text-xs font-medium" style={{ color: colors.muted, fontFamily: "'Inter', sans-serif" }}>
            AI-Powered Coaching Engine v2
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-[clamp(1.75rem,5vw,4.5rem)] font-bold leading-[1.08] mb-4 sm:mb-6"
          style={{ fontFamily: "'Space Grotesk', sans-serif", color: colors.text }}
        >
          Transform Your Body
          <br className="hidden xs:inline" />
          with{' '}
          <span
            style={{
              background: `linear-gradient(90deg, ${colors.neon}, ${colors.blue})`,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            AI-Powered Coaching
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-sm sm:text-base md:text-lg max-w-xl mx-auto mb-8 sm:mb-10 px-2 sm:px-0"
          style={{ color: colors.muted, fontFamily: "'Inter', sans-serif" }}
        >
          A personal coach that reads your body, your habits, and your goals &mdash;
          then builds the plan, the workouts, and the daily nudges to get you there.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
        >
          <PrimaryButton onClick={onStart} icon={ArrowRight} className="w-full sm:w-auto text-sm sm:text-base">Start Assessment</PrimaryButton>
          <GhostButton onClick={onDemo} icon={Play} className="w-full sm:w-auto text-sm sm:text-base">View Demo</GhostButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-3 gap-3 sm:gap-6 max-w-md mx-auto mt-12 sm:mt-16"
        >
          {[
            { label: 'Active users', value: '24K+' },
            { label: 'Plans generated', value: '118K' },
            { label: 'Avg. health score lift', value: '+22' },
          ].map((s) => (
            <div key={s.label}>
              <div
                className="text-lg sm:text-2xl font-semibold"
                style={{ fontFamily: "'JetBrains Mono', monospace", color: colors.text }}
              >
                {s.value}
              </div>
              <div className="text-[10px] sm:text-xs mt-0.5 sm:mt-1" style={{ color: colors.muted }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
