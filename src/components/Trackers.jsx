import { Droplets, Moon, Smile } from 'lucide-react';
import GlassCard from './ui/GlassCard';
import SectionLabel from './ui/SectionLabel';
import StatNumber from './ui/StatNumber';
import GhostButton from './ui/GhostButton';
import { useTheme } from '../hooks/useTheme';
import { COLORS, COLORS_LIGHT } from '../utils/constants';

const moods = [
  { id: 'great', icon: '\uD83D\uDE04', label: 'Great' },
  { id: 'good', icon: '\uD83D\uDE42', label: 'Good' },
  { id: 'okay', icon: '\uD83D\uDE10', label: 'Okay' },
  { id: 'low', icon: '\uD83D\uDE14', label: 'Low' },
];

export default function Trackers({ water, setWater, sleep, setSleep, mood, setMood }) {
  const { dark } = useTheme();
  const colors = dark ? COLORS : COLORS_LIGHT;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
      <GlassCard className="p-4 sm:p-6">
        <div className="flex items-center gap-2 mb-2 sm:mb-3">
          <Droplets size={16} className="sm:w-[18px]" style={{ color: colors.blue }} />
          <SectionLabel>Water Intake</SectionLabel>
        </div>
        <StatNumber value={water.toFixed(1)} suffix="L" color={colors.blue} size="text-2xl sm:text-3xl" />
        <div className="flex gap-2 mt-2 sm:mt-3">
          <GhostButton onClick={() => setWater((w) => Math.max(0, w - 0.25))} className="!px-2.5 sm:!px-3 !py-1.5 text-xs sm:text-sm">\u2212</GhostButton>
          <GhostButton onClick={() => setWater((w) => w + 0.25)} className="!px-2.5 sm:!px-3 !py-1.5 text-xs sm:text-sm">+ 250ml</GhostButton>
        </div>
      </GlassCard>

      <GlassCard className="p-4 sm:p-6">
        <div className="flex items-center gap-2 mb-2 sm:mb-3">
          <Moon size={16} className="sm:w-[18px]" style={{ color: colors.neon }} />
          <SectionLabel>Sleep Last Night</SectionLabel>
        </div>
        <StatNumber value={sleep} suffix="hrs" color={colors.neon} size="text-2xl sm:text-3xl" />
        <input type="range" min="0" max="12" step="0.5" value={sleep} onChange={(e) => setSleep(+e.target.value)} className="fm-range w-full mt-2 sm:mt-3" />
      </GlassCard>

      <GlassCard className="p-4 sm:p-6">
        <div className="flex items-center gap-2 mb-2 sm:mb-3">
          <Smile size={16} className="sm:w-[18px]" style={{ color: COLORS.warn }} />
          <SectionLabel>Mood Check-in</SectionLabel>
        </div>
        <div className="flex gap-1.5 sm:gap-2">
          {moods.map((m) => (
            <button
              key={m.id}
              onClick={() => setMood(m.id)}
              className="flex-1 flex flex-col items-center gap-1 p-1.5 sm:p-2 rounded-lg min-h-[52px] sm:min-h-0"
              style={{ background: mood === m.id ? 'rgba(57,255,20,0.1)' : 'rgba(255,255,255,0.03)' }}
            >
              <span className="text-base sm:text-xl">{m.icon}</span>
              <span className="text-[9px] sm:text-[10px]" style={{ color: colors.muted }}>{m.label}</span>
            </button>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
