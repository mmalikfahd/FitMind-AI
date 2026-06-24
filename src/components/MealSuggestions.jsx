import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Salad, Bot, ChevronRight } from 'lucide-react';
import GlassCard from './ui/GlassCard';
import SectionLabel from './ui/SectionLabel';
import { useTheme } from '../hooks/useTheme';
import { COLORS, COLORS_LIGHT } from '../utils/constants';
import { generateAIMeals } from '../services/aiService';

const MEAL_DB = {
  weightLoss: {
    breakfast: [
      { name: 'Greek yogurt & berries', cal: 280, protein: 22, carbs: 32, fat: 6 },
      { name: 'Veggie omelette (3 eggs)', cal: 320, protein: 28, carbs: 6, fat: 20 },
      { name: 'Overnight oats & almond milk', cal: 310, protein: 14, carbs: 48, fat: 8 },
    ],
    lunch: [
      { name: 'Grilled chicken & quinoa bowl', cal: 420, protein: 38, carbs: 35, fat: 12 },
      { name: 'Tuna salad wrap (whole wheat)', cal: 380, protein: 32, carbs: 30, fat: 10 },
      { name: 'Lentil & vegetable soup', cal: 340, protein: 20, carbs: 50, fat: 5 },
    ],
    dinner: [
      { name: 'Salmon with roasted veggies', cal: 450, protein: 40, carbs: 20, fat: 22 },
      { name: 'Lean turkey stir-fry', cal: 380, protein: 35, carbs: 28, fat: 10 },
      { name: 'Grilled tofu & broccoli', cal: 320, protein: 28, carbs: 18, fat: 14 },
    ],
    snack: [
      { name: 'Apple & almond butter', cal: 180, protein: 5, carbs: 25, fat: 8 },
      { name: 'Protein shake (whey + water)', cal: 150, protein: 30, carbs: 4, fat: 2 },
      { name: 'Cottage cheese & cucumber', cal: 140, protein: 16, carbs: 6, fat: 6 },
    ],
  },
  muscleGain: {
    breakfast: [
      { name: 'Protein pancakes & eggs', cal: 480, protein: 40, carbs: 50, fat: 12 },
      { name: 'Whole grain toast + avocado + eggs', cal: 520, protein: 28, carbs: 40, fat: 22 },
    ],
    lunch: [
      { name: 'Beef & sweet potato bowl', cal: 620, protein: 48, carbs: 55, fat: 18 },
      { name: 'Chicken thigh & rice meal prep', cal: 580, protein: 44, carbs: 60, fat: 14 },
    ],
    dinner: [
      { name: 'Steak & roasted potatoes', cal: 650, protein: 50, carbs: 40, fat: 28 },
      { name: 'Salmon, quinoa & asparagus', cal: 560, protein: 45, carbs: 45, fat: 18 },
    ],
    snack: [
      { name: 'Greek yogurt + granola + honey', cal: 280, protein: 20, carbs: 35, fat: 6 },
      { name: 'Protein shake (milk + banana)', cal: 300, protein: 35, carbs: 30, fat: 5 },
    ],
  },
  general: {
    breakfast: [
      { name: 'Scrambled eggs & toast', cal: 380, protein: 24, carbs: 30, fat: 16 },
      { name: 'Smoothie bowl', cal: 350, protein: 16, carbs: 50, fat: 10 },
    ],
    lunch: [
      { name: 'Mixed grain bowl with chicken', cal: 480, protein: 35, carbs: 45, fat: 14 },
      { name: 'Turkey & cheese sandwich', cal: 420, protein: 30, carbs: 40, fat: 12 },
    ],
    dinner: [
      { name: 'Baked cod & vegetables', cal: 400, protein: 38, carbs: 25, fat: 14 },
      { name: 'Chickpea curry & rice', cal: 430, protein: 18, carbs: 60, fat: 12 },
    ],
    snack: [
      { name: 'Mixed nuts & dried fruit', cal: 220, protein: 6, carbs: 20, fat: 14 },
      { name: 'Hummus & veggie sticks', cal: 180, protein: 8, carbs: 18, fat: 10 },
    ],
  },
};

export default function MealSuggestions({ goal }) {
  const [mealType, setMealType] = useState('breakfast');
  const [aiMeals, setAiMeals] = useState(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const { dark } = useTheme();
  const colors = dark ? COLORS : COLORS_LIGHT;

  useEffect(() => {
    let cancelled = false;
    setLoadingAi(true);
    generateAIMeals({ goal, weight: 0, exerciseFreq: 0 }, mealType).then((result) => {
      if (!cancelled && result && result.length > 0) setAiMeals(result);
      if (!cancelled) setLoadingAi(false);
    });
    return () => { cancelled = true; };
  }, [goal, mealType]);

  const suggestions = useMemo(() => {
    if (aiMeals && aiMeals.length > 0) return aiMeals;
    const db = MEAL_DB[goal] || MEAL_DB.general;
    return db[mealType] || db.breakfast;
  }, [goal, mealType, aiMeals]);

  const mealTypes = [
    { id: 'breakfast', label: 'Breakfast', icon: '\uD83C\uDF73' },
    { id: 'lunch', label: 'Lunch', icon: '\uD83E\uDD58' },
    { id: 'dinner', label: 'Dinner', icon: '\uD83C\uDF74' },
    { id: 'snack', label: 'Snack', icon: '\uD83C\uDF6C' },
  ];

  return (
    <GlassCard className="w-full p-4 sm:p-6">
      <div className="flex items-center gap-2 mb-3">
        <Salad size={16} className="sm:w-[18px] sm:h-[18px]" style={{ color: colors.neon }} />
        <SectionLabel>AI Meal Suggestions</SectionLabel>
        {loadingAi && (
          <span className="text-[10px] flex items-center gap-1 ml-auto" style={{ color: colors.muted }}>
            <Bot size={10} /> gen...
          </span>
        )}
        {aiMeals && !loadingAi && (
          <span className="text-[10px] px-1.5 py-0.5 rounded ml-auto" style={{ background: 'rgba(57,255,20,0.12)', color: colors.neon }}>
            AI
          </span>
        )}
      </div>

      <div className="flex gap-2 mb-4 overflow-x-auto pb-1 scrollbar-thin -mx-1 px-1 touch-pan-x">
        {mealTypes.map((mt) => (
          <button
            key={mt.id}
            onClick={() => setMealType(mt.id)}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-medium border transition-colors whitespace-nowrap shrink-0"
            style={{
              borderColor: mealType === mt.id ? colors.neon : colors.border,
              background: mealType === mt.id ? 'rgba(57,255,20,0.1)' : 'rgba(255,255,255,0.02)',
              color: mealType === mt.id ? colors.neon : colors.muted,
            }}
          >
            <span className="text-xs sm:text-sm">{mt.icon}</span>
            {mt.label}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {suggestions.map((meal, i) => (
          <motion.div
            key={meal.name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center justify-between p-2.5 sm:p-3 rounded-lg"
            style={{ background: 'rgba(255,255,255,0.03)' }}
          >
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-medium truncate" style={{ color: colors.text }}>{meal.name}</div>
              <div className="text-[10px] sm:text-[11px]" style={{ color: colors.muted, fontFamily: "'JetBrains Mono', monospace" }}>
                {meal.cal} kcal &middot; P{meal.protein} C{meal.carbs} F{meal.fat}
              </div>
            </div>
            <ChevronRight size={14} className="sm:w-[16px] sm:h-[16px] shrink-0 ml-2" style={{ color: colors.muted }} />
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}
