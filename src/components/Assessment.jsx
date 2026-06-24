import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, Flame, Dumbbell, Activity, Heart } from 'lucide-react';
import GlassCard from './ui/GlassCard';
import PrimaryButton from './ui/PrimaryButton';
import GhostButton from './ui/GhostButton';
import AIThinking from './AIThinking';
import { useTheme } from '../hooks/useTheme';
import { COLORS, COLORS_LIGHT, STEPS } from '../utils/constants';

export default function Assessment({ onComplete }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    name: '',
    age: 28,
    gender: 'male',
    height: 175,
    weight: 80,
    targetWeight: 72,
    activity: 'moderate',
    sleep: 7,
    water: 2,
    exerciseFreq: 3,
    goal: 'weightLoss',
  });
  const [thinking, setThinking] = useState(false);
  const { dark } = useTheme();
  const colors = dark ? COLORS : COLORS_LIGHT;

  const update = (k, v) => setData((d) => ({ ...d, [k]: v }));

  const canNext = () => {
    if (step === 0) return data.name.trim().length > 0 && data.age > 0 && data.height > 0 && data.weight > 0;
    return true;
  };

  const handleSubmit = () => setThinking(true);

  if (thinking) {
    return (
      <GlassCard className="w-full max-w-2xl mx-auto p-4 sm:p-8">
        <AIThinking
          lines={[
            'Parsing biometric inputs',
            'Calculating BMR & calorie targets',
            'Cross-referencing activity & sleep data',
            'Generating personalized plan',
            'Optimizing macro split',
          ]}
          onDone={() => onComplete(data)}
        />
      </GlassCard>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto px-4 sm:px-0">
      <div className="flex items-center gap-2 mb-6 sm:mb-8">
        {STEPS.map((s, i) => (
          <div key={s} className="flex-1">
            <div
              className="h-1 rounded-full overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.08)' }}
            >
              <motion.div
                className="h-full"
                style={{ background: i <= step ? colors.neon : 'transparent' }}
                initial={{ width: 0 }}
                animate={{ width: i <= step ? '100%' : '0%' }}
              />
            </div>
            <div
              className="text-[10px] sm:text-xs mt-1.5 sm:mt-2"
              style={{ color: i === step ? colors.text : colors.muted, fontFamily: "'Inter', sans-serif" }}
            >
              {s}
            </div>
          </div>
        ))}
      </div>

      <GlassCard className="w-full p-4 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {step === 0 && (
              <div className="space-y-4 sm:space-y-5">
                <h3 className="text-lg sm:text-xl font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif", color: colors.text }}>
                  Tell us about you
                </h3>
                <Field label="Name" colors={colors}>
                  <input
                    value={data.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="Your name"
                    className="fm-input text-sm"
                  />
                </Field>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <Field label="Age" colors={colors}>
                    <input type="number" value={data.age} onChange={(e) => update('age', +e.target.value)} className="fm-input text-sm" />
                  </Field>
                  <Field label="Gender" colors={colors}>
                    <select value={data.gender} onChange={(e) => update('gender', e.target.value)} className="fm-input text-sm">
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </Field>
                </div>
                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                  <Field label="Height (cm)" colors={colors}>
                    <input type="number" value={data.height} onChange={(e) => update('height', +e.target.value)} className="fm-input text-sm" />
                  </Field>
                  <Field label="Weight (kg)" colors={colors}>
                    <input type="number" value={data.weight} onChange={(e) => update('weight', +e.target.value)} className="fm-input text-sm" />
                  </Field>
                  <Field label="Target (kg)" colors={colors}>
                    <input type="number" value={data.targetWeight} onChange={(e) => update('targetWeight', +e.target.value)} className="fm-input text-sm" />
                  </Field>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4 sm:space-y-5">
                <h3 className="text-lg sm:text-xl font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif", color: colors.text }}>
                  Your lifestyle
                </h3>
                <Field label="Daily activity level" colors={colors}>
                  <select value={data.activity} onChange={(e) => update('activity', e.target.value)} className="fm-input text-sm">
                    <option value="sedentary">Sedentary (little to no exercise)</option>
                    <option value="light">Light (1-3 days/week)</option>
                    <option value="moderate">Moderate (3-5 days/week)</option>
                    <option value="active">Active (6-7 days/week)</option>
                    <option value="veryActive">Very active (physical job + training)</option>
                  </select>
                </Field>
                <Field label={`Sleep duration \u2014 ${data.sleep}h/night`} colors={colors}>
                  <input type="range" min="4" max="10" step="0.5" value={data.sleep} onChange={(e) => update('sleep', +e.target.value)} className="fm-range w-full" />
                </Field>
                <Field label={`Water intake \u2014 ${data.water}L/day`} colors={colors}>
                  <input type="range" min="0.5" max="5" step="0.5" value={data.water} onChange={(e) => update('water', +e.target.value)} className="fm-range w-full" />
                </Field>
                <Field label={`Exercise frequency \u2014 ${data.exerciseFreq}x/week`} colors={colors}>
                  <input type="range" min="0" max="7" step="1" value={data.exerciseFreq} onChange={(e) => update('exerciseFreq', +e.target.value)} className="fm-range w-full" />
                </Field>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4 sm:space-y-5">
                <h3 className="text-lg sm:text-xl font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif", color: colors.text }}>
                  What&apos;s your goal?
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'weightLoss', label: 'Weight Loss', icon: Flame },
                    { id: 'muscleGain', label: 'Muscle Gain', icon: Dumbbell },
                    { id: 'recomposition', label: 'Body Recomposition', icon: Activity },
                    { id: 'general', label: 'General Fitness', icon: Heart },
                  ].map((g) => (
                    <button
                      key={g.id}
                      onClick={() => update('goal', g.id)}
                      className="flex flex-col items-start gap-1.5 sm:gap-2 p-3 sm:p-4 rounded-xl border text-left transition-colors min-h-[80px] sm:min-h-0"
                      style={{
                        borderColor: data.goal === g.id ? colors.neon : colors.border,
                        background: data.goal === g.id ? 'rgba(57,255,20,0.08)' : 'rgba(255,255,255,0.02)',
                      }}
                    >
                      <g.icon size={18} className="sm:w-[20px] sm:h-[20px]" style={{ color: data.goal === g.id ? colors.neon : colors.muted }} />
                      <span className="text-xs sm:text-sm font-medium leading-tight" style={{ color: colors.text, fontFamily: "'Inter', sans-serif" }}>
                        {g.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between mt-6 sm:mt-8 gap-3">
          <GhostButton
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            icon={ChevronLeft}
            className={`text-sm sm:text-base ${step === 0 ? 'opacity-0 pointer-events-none' : ''}`}
          >
            <span className="hidden sm:inline">Back</span>
            <span className="sm:hidden">Back</span>
          </GhostButton>
          {step < STEPS.length - 1 ? (
            <PrimaryButton onClick={() => canNext() && setStep((s) => s + 1)} icon={ChevronRight} className="text-sm sm:text-base">
              Continue
            </PrimaryButton>
          ) : (
            <PrimaryButton onClick={handleSubmit} icon={Sparkles} className="text-sm sm:text-base">
              Generate My Plan
            </PrimaryButton>
          )}
        </div>
      </GlassCard>
    </div>
  );
}

function Field({ label, children, colors }) {
  return (
    <label className="block">
      <span className="text-[10px] sm:text-xs font-medium mb-1 sm:mb-1.5 block" style={{ color: colors.muted, fontFamily: "'Inter', sans-serif" }}>
        {label}
      </span>
      {children}
    </label>
  );
}
