import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Timer, Flame, Zap, Play, CheckCircle2 } from 'lucide-react';
import GlassCard from './ui/GlassCard';
import SectionLabel from './ui/SectionLabel';
import PrimaryButton from './ui/PrimaryButton';
import GhostButton from './ui/GhostButton';
import Chip from './ui/Chip';
import Stat from './ui/Stat';
import AIThinking from './AIThinking';
import { buildWorkoutPlan } from '../utils/calculations';
import { generateAIWorkout } from '../services/aiService';
import { useTheme } from '../hooks/useTheme';
import { COLORS, COLORS_LIGHT } from '../utils/constants';
import { useToast } from '../hooks/useToast';

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function WorkoutGenerator({ profile, onComplete }) {
  const [level, setLevel] = useState('Beginner');
  const [category, setCategory] = useState('Home Workout');
  const [generating, setGenerating] = useState(false);
  const [plan, setPlan] = useState(() => buildWorkoutPlan({ goal: profile.goal, level: 'Beginner', category: 'Home Workout' }));
  const [workoutActive, setWorkoutActive] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [currentExercise, setCurrentExercise] = useState(0);
  const [restTimer, setRestTimer] = useState(null);
  const [restRemaining, setRestRemaining] = useState(0);
  const [completed, setCompleted] = useState(false);
  const timerRef = useRef(null);
  const restRef = useRef(null);
  const { dark } = useTheme();
  const colors = dark ? COLORS : COLORS_LIGHT;
  const { addToast } = useToast();

  const generate = async () => {
    setGenerating(true);
    setWorkoutActive(false);
    setCompleted(false);
    setElapsed(0);
    setCurrentExercise(0);
    setRestTimer(null);
    const aiPlan = await generateAIWorkout(profile, level, category);
    if (aiPlan && aiPlan.exercises && aiPlan.exercises.length > 0) {
      setPlan(aiPlan);
      setGenerating(false);
    } else {
      setTimeout(() => {
        setPlan(buildWorkoutPlan({ goal: profile.goal, level, category }));
        setGenerating(false);
      }, 900);
    }
  };

  const startWorkout = () => {
    setWorkoutActive(true);
    setElapsed(0);
    setCurrentExercise(0);
    setCompleted(false);
    addToast('Workout started! Let\'s go!', 'info');
  };

  useEffect(() => {
    if (!workoutActive || completed) return;
    timerRef.current = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(timerRef.current);
  }, [workoutActive, completed]);

  useEffect(() => {
    if (restTimer === null) return;
    restRef.current = setInterval(() => {
      setRestRemaining((r) => {
        if (r <= 1) {
          clearInterval(restRef.current);
          setRestTimer(null);
          setCurrentExercise((ex) => ex + 1);
          addToast('Rest over! Next exercise', 'info');
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(restRef.current);
  }, [restTimer, addToast]);

  const completeExercise = () => {
    if (currentExercise < plan.exercises.length - 1) {
      setRestTimer(true);
      setRestRemaining(45);
      addToast('Rest 45s', 'warn');
    } else {
      setCompleted(true);
      setWorkoutActive(false);
      addToast(`Workout complete! +${plan.calories} cal burned`, 'success');
      if (onComplete) onComplete(plan.calories);
    }
  };

  const skipRest = () => {
    clearInterval(restRef.current);
    setRestTimer(null);
    setCurrentExercise((ex) => ex + 1);
  };

  return (
    <div className="w-full space-y-4 sm:space-y-5">
      <div>
        <SectionLabel>AI Workout Generator</SectionLabel>
        <h3 className="text-xl sm:text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif", color: colors.text }}>
          Build today&apos;s session
        </h3>
      </div>

      <div className="flex flex-wrap gap-2 sm:gap-3">
        {['Beginner', 'Intermediate', 'Advanced'].map((l) => (
          <Chip key={l} active={level === l} onClick={() => setLevel(l)}>{l}</Chip>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 sm:gap-3">
        {['Home Workout', 'Gym Workout', 'Cardio', 'Fat Burning', 'Strength Training'].map((c) => (
          <Chip key={c} active={category === c} onClick={() => setCategory(c)} variant="blue">{c}</Chip>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <PrimaryButton onClick={generate} icon={Sparkles} className="w-full sm:w-auto text-sm">
          {generating ? 'Generating...' : 'Generate Workout'}
        </PrimaryButton>
        {!generating && !workoutActive && !completed && (
          <GhostButton onClick={startWorkout} icon={Play} className="w-full sm:w-auto text-sm">Start Workout</GhostButton>
        )}
      </div>

      <AnimatePresence mode="wait">
        {generating ? (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <GlassCard className="p-6 sm:p-8 flex items-center justify-center">
              <AIThinking lines={['Selecting movements', 'Balancing intensity']} onDone={() => {}} />
            </GlassCard>
          </motion.div>
        ) : restTimer !== null ? (
          <motion.div key="rest" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <GlassCard className="p-6 sm:p-8 text-center">
              <div
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: 'rgba(57,255,20,0.08)', border: `2px solid ${colors.neon}` }}
              >
                <span className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: "'JetBrains Mono', monospace", color: colors.neon }}>
                  {restRemaining}
                </span>
              </div>
              <p className="text-base sm:text-lg font-semibold mb-1" style={{ color: colors.text }}>Rest period</p>
              <p className="text-xs sm:text-sm mb-4" style={{ color: colors.muted }}>
                Next: {plan.exercises[currentExercise + 1]?.[0] || 'Done!'}
              </p>
              <GhostButton onClick={skipRest} className="!px-6 text-sm">Skip rest</GhostButton>
            </GlassCard>
          </motion.div>
        ) : workoutActive ? (
          <motion.div key="active" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <GlassCard className="p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <Stat icon={Timer} label="Time" value={formatTime(elapsed)} color={colors.neon} />
                <Stat icon={Flame} label="Cal" value={`${plan.calories} kcal`} color={colors.neon} />
                <div className="text-[10px] sm:text-xs" style={{ color: colors.muted }}>
                  {currentExercise + 1}/{plan.exercises.length}
                </div>
              </div>

              <div className="h-1 rounded-full mb-4 overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: colors.neon }}
                  animate={{ width: `${((currentExercise + 1) / plan.exercises.length) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              <motion.div
                key={currentExercise}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 sm:p-6 rounded-xl mb-4 text-center"
                style={{ background: 'rgba(57,255,20,0.06)', border: '1px solid rgba(57,255,20,0.2)' }}
              >
                <p className="text-[10px] sm:text-xs mb-1" style={{ color: colors.muted }}>Current exercise</p>
                <p className="text-lg sm:text-xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif", color: colors.text }}>
                  {plan.exercises[currentExercise]?.[0]}
                </p>
                <p className="text-xs sm:text-sm mt-1" style={{ color: colors.neon, fontFamily: "'JetBrains Mono', monospace" }}>
                  {plan.exercises[currentExercise]?.[1]}
                </p>
              </motion.div>

              <PrimaryButton onClick={completeExercise} icon={CheckCircle2} className="w-full text-sm">
                {currentExercise < plan.exercises.length - 1 ? 'Complete & Rest' : 'Finish Workout'}
              </PrimaryButton>
            </GlassCard>
          </motion.div>
        ) : completed ? (
          <motion.div key="completed" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <GlassCard className="p-6 sm:p-8 text-center">
              <div
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: 'rgba(57,255,20,0.12)' }}
              >
                <CheckCircle2 size={32} className="sm:w-[40px] sm:h-[40px]" style={{ color: colors.neon }} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif", color: colors.text }}>
                Workout Complete!
              </h3>
              <p className="text-xs sm:text-sm mb-2" style={{ color: colors.muted }}>
                Duration: {formatTime(elapsed)} &middot; {plan.calories} kcal burned
              </p>
              <p className="text-xs" style={{ color: colors.blue, fontFamily: "'JetBrains Mono', monospace" }}>
                +{plan.calories} XP earned
              </p>
            </GlassCard>
          </motion.div>
        ) : (
          <motion.div key="plan" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <GlassCard className="p-4 sm:p-6">
              <div className="flex flex-wrap gap-4 sm:gap-6 mb-4 sm:mb-5">
                <Stat icon={Timer} label="Duration" value={`${plan.duration} min`} />
                <Stat icon={Flame} label="Calories" value={`${plan.calories} kcal`} color={colors.neon} />
                <Stat icon={Zap} label="Difficulty" value={plan.difficulty} color={colors.blue} />
              </div>
              <div className="space-y-2">
                {plan.exercises.map(([name, reps], i) => (
                  <div
                    key={name}
                    className="flex items-center justify-between p-2.5 sm:p-3 rounded-lg"
                    style={{ background: 'rgba(255,255,255,0.03)' }}
                  >
                    <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                      <span
                        className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-semibold shrink-0"
                        style={{ background: 'rgba(57,255,20,0.12)', color: colors.neon, fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {i + 1}
                      </span>
                      <span className="text-xs sm:text-sm font-medium truncate" style={{ color: colors.text, fontFamily: "'Inter', sans-serif" }}>{name}</span>
                    </div>
                    <span className="text-[10px] sm:text-xs shrink-0 ml-2" style={{ color: colors.muted, fontFamily: "'JetBrains Mono', monospace" }}>{reps}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
