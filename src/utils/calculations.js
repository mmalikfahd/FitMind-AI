import { ACTIVITY_MULTIPLIERS, EXERCISE_BANK } from './constants';

export function calcBMI(weightKg, heightCm) {
  const h = heightCm / 100;
  return weightKg / (h * h);
}

export function bmiCategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', color: '#00A3FF' };
  if (bmi < 25) return { label: 'Healthy range', color: '#39FF14' };
  if (bmi < 30) return { label: 'Above range', color: '#FFB23F' };
  return { label: 'Well above range', color: '#FF5C5C' };
}

export function calcBMR({ weight, height, age, gender }) {
  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  }
  return 10 * weight + 6.25 * height - 5 * age - 161;
}

export function calcTDEE({ weight, height, age, gender, activity }) {
  const bmr = calcBMR({ weight, height, age, gender });
  return bmr * (ACTIVITY_MULTIPLIERS[activity] || 1.2);
}

export function calcCalorieTarget(tdee, goal) {
  if (goal === 'weightLoss') return tdee - 450;
  if (goal === 'muscleGain') return tdee + 300;
  if (goal === 'recomposition') return tdee - 150;
  return tdee;
}

export function estimateWeeks(currentWeight, targetWeight, goal) {
  const diff = Math.abs(currentWeight - targetWeight);
  if (diff < 0.5) return 0;
  const ratePerWeek = goal === 'muscleGain' ? 0.25 : 0.5;
  return Math.max(1, Math.round(diff / ratePerWeek));
}

export function healthScore({ bmi, sleep, water, exerciseFreq, activity }) {
  let score = 0;
  if (bmi >= 18.5 && bmi < 25) score += 30;
  else if (bmi < 18.5 || (bmi >= 25 && bmi < 30)) score += 18;
  else score += 8;
  if (sleep >= 7 && sleep <= 9) score += 25;
  else if (sleep >= 6) score += 15;
  else score += 6;
  score += Math.min(15, (water / 2.5) * 15);
  score += Math.min(20, (exerciseFreq / 5) * 20);
  const actMap = { sedentary: 2, light: 5, moderate: 7.5, active: 9, veryActive: 10 };
  score += actMap[activity] || 2;
  return Math.round(Math.min(100, score));
}

export function calcMacros(calorieTarget, weightKg, goal) {
  const proteinG = Math.round(weightKg * (goal === 'muscleGain' ? 2.0 : 1.6));
  const fatG = Math.round((calorieTarget * 0.25) / 9);
  const carbG = Math.round((calorieTarget - proteinG * 4 - fatG * 9) / 4);
  return { protein: proteinG, carbs: carbG, fat: fatG };
}

export function buildWorkoutPlan({ goal, level, category }) {
  const list = EXERCISE_BANK[category] || EXERCISE_BANK['Home Workout'];
  const countMap = { Beginner: 4, Intermediate: 5, Advanced: 6 };
  const count = countMap[level] || 4;
  const exercises = [...list].sort(() => Math.random() - 0.5).slice(0, count);
  const durationMap = { Beginner: 25, Intermediate: 40, Advanced: 55 };
  const calMap = { Beginner: 180, Intermediate: 320, Advanced: 480 };
  return {
    duration: durationMap[level],
    calories: calMap[level] + (category === 'Cardio' || category === 'Fat Burning' ? 60 : 0),
    difficulty: level,
    exercises,
  };
}

export function generateWeightSeries(start, target, weeks) {
  const points = [];
  const n = Math.min(12, Math.max(6, weeks || 8));
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const noise = Math.sin(i * 1.7) * 0.3;
    points.push({
      week: `W${i}`,
      weight: +(start + (target - start) * t + noise).toFixed(1),
    });
  }
  return points;
}

export const weeklyActivity = [
  { day: 'Mon', minutes: 35 },
  { day: 'Tue', minutes: 20 },
  { day: 'Wed', minutes: 50 },
  { day: 'Thu', minutes: 0 },
  { day: 'Fri', minutes: 40 },
  { day: 'Sat', minutes: 60 },
  { day: 'Sun', minutes: 15 },
];

export const calVsBurn = [
  { day: 'Mon', consumed: 1900, burned: 2200 },
  { day: 'Tue', consumed: 2100, burned: 2150 },
  { day: 'Wed', consumed: 1800, burned: 2300 },
  { day: 'Thu', consumed: 2000, burned: 2100 },
  { day: 'Fri', consumed: 1950, burned: 2250 },
  { day: 'Sat', consumed: 2200, burned: 2400 },
  { day: 'Sun', consumed: 1850, burned: 2000 },
];
