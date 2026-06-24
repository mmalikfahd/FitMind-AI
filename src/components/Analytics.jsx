import { useMemo } from 'react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, RadialBarChart, RadialBar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import GlassCard from './ui/GlassCard';
import SectionLabel from './ui/SectionLabel';
import { useTheme } from '../hooks/useTheme';
import { COLORS, COLORS_LIGHT } from '../utils/constants';
import { generateWeightSeries, weeklyActivity, calVsBurn } from '../utils/calculations';

export default function Analytics({ profile, weeks }) {
  const { dark } = useTheme();
  const colors = dark ? COLORS : COLORS_LIGHT;
  const weightSeries = useMemo(() => generateWeightSeries(profile.weight, profile.targetWeight, weeks), [profile, weeks]);
  const progressPct = Math.min(100, Math.round(
    (1 - Math.abs(profile.weight - profile.targetWeight) / Math.max(1, Math.abs(profile.weight - profile.targetWeight) + 3)) * 100
  ));

  const tooltipStyle = {
    contentStyle: { background: colors.surfaceSolid, border: `1px solid ${colors.border}`, borderRadius: 8, fontSize: 12 },
    labelStyle: { color: colors.text },
  };

  return (
    <div className="w-full space-y-4 sm:space-y-5">
      <div>
        <SectionLabel>Fitness Analytics</SectionLabel>
        <h3 className="text-xl sm:text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif", color: colors.text }}>
          Progress over time
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <GlassCard className="p-4 sm:p-6">
          <SectionLabel>Weight Progress</SectionLabel>
          <div className="h-48 sm:h-56 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weightSeries}>
                <defs><linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={colors.neon} stopOpacity={0.4} /><stop offset="100%" stopColor={colors.neon} stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="week" stroke={colors.muted} fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke={colors.muted} fontSize={10} tickLine={false} axisLine={false} domain={['auto', 'auto']} width={35} />
                <Tooltip {...tooltipStyle} />
                <Area type="monotone" dataKey="weight" stroke={colors.neon} fill="url(#weightGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-4 sm:p-6">
          <SectionLabel>Weekly Activity</SectionLabel>
          <div className="h-48 sm:h-56 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyActivity}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="day" stroke={colors.muted} fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke={colors.muted} fontSize={10} tickLine={false} axisLine={false} width={25} />
                <Tooltip {...tooltipStyle} />
                <Bar dataKey="minutes" fill={colors.blue} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-4 sm:p-6">
          <SectionLabel>Calories Consumed vs Burned</SectionLabel>
          <div className="h-48 sm:h-56 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={calVsBurn}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="day" stroke={colors.muted} fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke={colors.muted} fontSize={10} tickLine={false} axisLine={false} width={30} />
                <Tooltip {...tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 10, color: colors.muted }} />
                <Line type="monotone" dataKey="consumed" stroke={COLORS.warn} strokeWidth={2} dot={false} name="Consumed" />
                <Line type="monotone" dataKey="burned" stroke={colors.neon} strokeWidth={2} dot={false} name="Burned" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-4 sm:p-6 flex flex-col items-center justify-center">
          <SectionLabel>Goal Completion</SectionLabel>
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart innerRadius="75%" outerRadius="100%" data={[{ value: progressPct, fill: colors.blue }]} startAngle={90} endAngle={-270}>
                <RadialBar dataKey="value" cornerRadius={20} fill={colors.blue} background={{ fill: 'rgba(255,255,255,0.06)' }} max={100} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xl sm:text-2xl font-bold" style={{ fontFamily: "'JetBrains Mono', monospace", color: colors.text }}>{progressPct}%</span>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
