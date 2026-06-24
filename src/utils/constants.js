export const COLORS = {
  bg: '#0B0F0E',
  surface: 'rgba(18,26,24,0.65)',
  surfaceSolid: '#121A18',
  border: 'rgba(255,255,255,0.08)',
  neon: '#39FF14',
  blue: '#00A3FF',
  text: '#E8F4EF',
  muted: '#7C9189',
  danger: '#FF5C5C',
  warn: '#FFB23F',
};

export const COLORS_LIGHT = {
  bg: '#F4F7F6',
  surface: 'rgba(255,255,255,0.75)',
  surfaceSolid: '#FFFFFF',
  border: 'rgba(0,0,0,0.08)',
  neon: '#2BCB00',
  blue: '#0088E6',
  text: '#1A1A1A',
  muted: '#6B7A73',
  danger: '#E84545',
  warn: '#E8962A',
};

export const STEPS = ['Personal', 'Lifestyle', 'Goal'];

export const MOTIVATION_MESSAGES = [
  "You're only one workout away from becoming stronger than yesterday.",
  'Small consistent steps compound into real change. Today counts.',
  'Your body is listening to every choice you make today. Choose well.',
  "Progress isn't always visible on the scale — trust the process.",
  'Discipline today is freedom tomorrow. Keep showing up.',
  "You don't have to be extreme, just consistent.",
  'Every rep is a vote for the person you are becoming.',
  'Rest is part of training. Recover well, return stronger.',
  'Your only competition is the person you were yesterday.',
  'The best time to start was yesterday. The next best time is now.',
];

export const BADGES = [
  { id: 'first-workout', label: 'First Step', icon: 'Footprints', desc: 'Completed your first workout' },
  { id: 'streak-3', label: 'On a Roll', icon: 'Flame', desc: '3-day streak' },
  { id: 'streak-7', label: 'Week Warrior', icon: 'Trophy', desc: '7-day streak' },
  { id: 'hydration', label: 'Hydro Hero', icon: 'Droplets', desc: 'Hit water goal 3 days running' },
  { id: 'early-bird', label: 'Early Riser', icon: 'Sun', desc: 'Logged a morning workout' },
  { id: 'consistency', label: 'Consistent Force', icon: 'Target', desc: 'Completed all weekly missions' },
];

export const ACTIVITY_MULTIPLIERS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  veryActive: 1.9,
};

export const EXERCISE_BANK = {
  'Home Workout': [
    ['Bodyweight squats', '3 x 15'],
    ['Push-ups', '3 x 12'],
    ['Glute bridges', '3 x 15'],
    ['Plank hold', '3 x 40s'],
    ['Mountain climbers', '3 x 30s'],
    ['Lunges', '3 x 12/side'],
    ['Bicycle crunches', '3 x 20'],
    ['Triceps dips (chair)', '3 x 12'],
  ],
  'Gym Workout': [
    ['Barbell squat', '4 x 8'],
    ['Bench press', '4 x 8'],
    ['Lat pulldown', '3 x 12'],
    ['Romanian deadlift', '3 x 10'],
    ['Seated row', '3 x 12'],
    ['Leg press', '3 x 12'],
    ['Dumbbell shoulder press', '3 x 10'],
    ['Cable crossovers', '3 x 12'],
  ],
  Cardio: [
    ['Treadmill intervals', '20 min'],
    ['Cycling steady-state', '25 min'],
    ['Jump rope', '5 x 2 min'],
    ['Rowing machine', '15 min'],
    ['Stair climber', '12 min'],
    ['Elliptical trainer', '20 min'],
  ],
  'Fat Burning': [
    ['Burpees', '4 x 12'],
    ['Kettlebell swings', '4 x 15'],
    ['High knees', '3 x 40s'],
    ['Jumping jacks', '3 x 45s'],
    ['Battle ropes', '4 x 30s'],
    ['Box jumps', '3 x 10'],
  ],
  'Strength Training': [
    ['Deadlift', '4 x 6'],
    ['Overhead press', '4 x 8'],
    ['Pull-ups', '3 x max'],
    ['Weighted dips', '3 x 10'],
    ['Barbell row', '3 x 10'],
    ['Front squat', '4 x 8'],
  ],
};

export const DEMO_PROFILE = {
  name: 'Alex',
  age: 29,
  gender: 'male',
  height: 178,
  weight: 84,
  targetWeight: 75,
  activity: 'moderate',
  sleep: 6.5,
  water: 1.8,
  exerciseFreq: 3,
  goal: 'weightLoss',
};
