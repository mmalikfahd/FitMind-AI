import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, X } from 'lucide-react';
import { RadialBarChart, RadialBar, ResponsiveContainer } from 'recharts';
import GlassCard from './ui/GlassCard';
import SectionLabel from './ui/SectionLabel';
import GhostButton from './ui/GhostButton';
import { useTheme } from '../hooks/useTheme';
import { COLORS, COLORS_LIGHT } from '../utils/constants';

export default function CalorieTracker({ calorieTarget }) {
  const [meals, setMeals] = useState([
    { id: 1, name: 'Oatmeal & berries', cal: 320, protein: 12, carbs: 54, fat: 6 },
    { id: 2, name: 'Grilled chicken bowl', cal: 540, protein: 45, carbs: 48, fat: 16 },
  ]);
  const [form, setForm] = useState({ name: '', cal: '', protein: '', carbs: '', fat: '' });
  const { dark } = useTheme();
  const colors = dark ? COLORS : COLORS_LIGHT;

  const totals = meals.reduce(
    (acc, m) => ({ cal: acc.cal + m.cal, protein: acc.protein + m.protein, carbs: acc.carbs + m.carbs, fat: acc.fat + m.fat }),
    { cal: 0, protein: 0, carbs: 0, fat: 0 }
  );
  const remaining = Math.max(0, calorieTarget - totals.cal);
  const pct = Math.min(100, Math.round((totals.cal / calorieTarget) * 100));

  const addMeal = () => {
    if (!form.name.trim() || !form.cal) return;
    setMeals((m) => [...m, { id: Date.now(), name: form.name, cal: +form.cal || 0, protein: +form.protein || 0, carbs: +form.carbs || 0, fat: +form.fat || 0 }]);
    setForm({ name: '', cal: '', protein: '', carbs: '', fat: '' });
  };

  const removeMeal = (id) => setMeals((m) => m.filter((x) => x.id !== id));

  return (
    <div className="w-full space-y-4 sm:space-y-5">
      <div>
        <SectionLabel>Smart Calorie Tracker</SectionLabel>
        <h3 className="text-xl sm:text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif", color: colors.text }}>
          Today&apos;s intake
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        <GlassCard className="p-4 sm:p-6 flex flex-col items-center">
          <div className="relative w-32 h-32 sm:w-36 sm:h-36">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart innerRadius="75%" outerRadius="100%" data={[{ value: pct, fill: colors.neon }]} startAngle={90} endAngle={-270}>
                <RadialBar dataKey="value" cornerRadius={20} fill={colors.neon} background={{ fill: 'rgba(255,255,255,0.06)' }} max={100} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl sm:text-2xl font-bold" style={{ fontFamily: "'JetBrains Mono', monospace", color: colors.text }}>{totals.cal}</span>
              <span className="text-[10px] sm:text-xs" style={{ color: colors.muted }}>kcal</span>
            </div>
          </div>
          <div className="text-xs sm:text-sm mt-2 sm:mt-3" style={{ color: colors.muted }}>
            <span style={{ color: colors.blue, fontFamily: "'JetBrains Mono', monospace" }}>{remaining}</span> kcal remaining
          </div>
        </GlassCard>

        <GlassCard className="p-4 sm:p-6 md:col-span-2">
          <SectionLabel>Macros</SectionLabel>
          <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-3">
            <MacroBar label="Protein" value={totals.protein} color={colors.neon} colors={colors} />
            <MacroBar label="Carbs" value={totals.carbs} color={colors.blue} colors={colors} />
            <MacroBar label="Fat" value={totals.fat} color={COLORS.warn} colors={colors} />
          </div>
        </GlassCard>
      </div>

      <GlassCard className="p-4 sm:p-6">
        <SectionLabel>Add a meal</SectionLabel>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-3 mt-2">
          <input className="fm-input text-sm col-span-2 sm:col-span-1" placeholder="Meal name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="fm-input text-sm" placeholder="kcal" type="number" value={form.cal} onChange={(e) => setForm({ ...form, cal: e.target.value })} />
          <input className="fm-input text-sm" placeholder="Protein" type="number" value={form.protein} onChange={(e) => setForm({ ...form, protein: e.target.value })} />
          <input className="fm-input text-sm" placeholder="Carbs" type="number" value={form.carbs} onChange={(e) => setForm({ ...form, carbs: e.target.value })} />
          <input className="fm-input text-sm" placeholder="Fat" type="number" value={form.fat} onChange={(e) => setForm({ ...form, fat: e.target.value })} />
        </div>
        <GhostButton onClick={addMeal} icon={Plus} className="mt-3 sm:mt-4 text-sm">Add Meal</GhostButton>

        <div className="mt-4 sm:mt-5 space-y-2">
          {meals.map((m) => (
            <div key={m.id} className="flex items-center justify-between p-2.5 sm:p-3 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-medium truncate" style={{ color: colors.text }}>{m.name}</div>
                <div className="text-[10px] sm:text-xs" style={{ color: colors.muted, fontFamily: "'JetBrains Mono', monospace" }}>
                  {m.cal} kcal &middot; P{m.protein} C{m.carbs} F{m.fat}
                </div>
              </div>
              <button onClick={() => removeMeal(m.id)} className="p-1.5 rounded-full hover:bg-white/5 shrink-0 ml-2">
                <X size={14} className="sm:w-[16px] sm:h-[16px]" style={{ color: colors.muted }} />
              </button>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

function MacroBar({ label, value, color, colors }) {
  const target = label === 'Protein' ? 150 : label === 'Carbs' ? 220 : 70;
  const pct = Math.min(100, Math.round((value / target) * 100));
  return (
    <div>
      <div className="flex justify-between text-[10px] sm:text-xs mb-1">
        <span style={{ color: colors.muted }}>{label}</span>
        <span style={{ color, fontFamily: "'JetBrains Mono', monospace" }}>{value}g</span>
      </div>
      <div className="h-1.5 sm:h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
        <motion.div className="h-full rounded-full" style={{ background: color }} initial={{ width: 0 }} animate={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
