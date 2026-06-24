const AI_STORAGE_KEY = 'fitmind-ai-key';
const AI_MODEL = 'gpt-4o-mini';

function getApiKey() {
  try {
    return localStorage.getItem(AI_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function setApiKey(key) {
  try {
    localStorage.setItem(AI_STORAGE_KEY, key);
  } catch {}
}

export function hasApiKey() {
  return !!getApiKey();
}

async function callOpenAI(systemPrompt, userPrompt, maxTokens = 800) {
  const key = getApiKey();
  if (!key) {
    throw new Error('No API key configured');
  }

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: AI_MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      max_tokens: maxTokens,
      temperature: 0.7,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`OpenAI API error (${res.status}): ${err}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content?.trim() || '';
}

/* ---------- AI-Powered Report ---------- */

export async function generateAIReport(profile) {
  if (!hasApiKey()) return null;

  const sysPrompt = `You are FitMind AI, a professional fitness and nutrition coach. 
Given a user's profile, generate a structured fitness report with:
1. A brief health assessment (2-3 sentences)
2. Specific, actionable advice tailored to their goal
3. A motivational closing statement

Keep it concise, warm, and evidence-based. Max 150 words.`;

  const userPrompt = `User profile:
- Name: ${profile.name}
- Age: ${profile.age}
- Gender: ${profile.gender}
- Height: ${profile.height}cm
- Weight: ${profile.weight}kg
- Target Weight: ${profile.targetWeight}kg
- Activity Level: ${profile.activity}
- Sleep: ${profile.sleep}h/night
- Water: ${profile.water}L/day
- Exercise Frequency: ${profile.exerciseFreq}x/week
- Goal: ${profile.goal}

Generate a personalized fitness report.`;

  try {
    return await callOpenAI(sysPrompt, userPrompt);
  } catch {
    return null;
  }
}

/* ---------- AI Workout Generation ---------- */

export async function generateAIWorkout(profile, level, category) {
  if (!hasApiKey()) return null;

  const sysPrompt = `You are a professional personal trainer. Generate a workout plan in valid JSON format only.
Return an object with: { "duration": number (minutes), "calories": number (estimated), "difficulty": string, "exercises": [[name, sets_reps], ...] }
Include 5-6 exercises. Be specific with exercise names and set/rep schemes.`;

  const userPrompt = `Generate a ${level} level ${category} workout for someone doing ${profile.goal}.
Their stats: ${profile.weight}kg, ${profile.age} years old, exercises ${profile.exerciseFreq}x/week.
Return valid JSON only.`;

  try {
    const raw = await callOpenAI(sysPrompt, userPrompt, 600);
    const json = JSON.parse(raw.replace(/```json|```/g, '').trim());
    return json;
  } catch {
    return null;
  }
}

/* ---------- AI Meal Suggestions ---------- */

export async function generateAIMeals(profile, mealType) {
  if (!hasApiKey()) return null;

  const sysPrompt = `You are a sports nutritionist. Generate 3 meal suggestions for a specific meal type.
Return valid JSON array only: [{ "name": string, "cal": number, "protein": number, "carbs": number, "fat": number }]
Each meal should be realistic, specific, and appropriate for the user's fitness goal.`;

  const userPrompt = `Suggest 3 ${mealType} meals for ${profile.goal} goal. 
User weighs ${profile.weight}kg, exercises ${profile.exerciseFreq}x/week.
Return valid JSON only.`;

  try {
    const raw = await callOpenAI(sysPrompt, userPrompt, 500);
    const json = JSON.parse(raw.replace(/```json|```/g, '').trim());
    return json;
  } catch {
    return null;
  }
}

/* ---------- AI Coach Message ---------- */

export async function generateAICoachMessage(profile, streak, recentActivity) {
  if (!hasApiKey()) return null;

  const sysPrompt = `You are FitMind AI, an empathetic and knowledgeable fitness coach.
Generate ONE short, motivational message (max 30 words) personalized to the user's situation.
Be specific, warm, and evidence-based. Never generic.`;

  const userPrompt = `User: ${profile.name}, Goal: ${profile.goal}, Streak: ${streak} days, 
Weight: ${profile.weight}kg, Target: ${profile.targetWeight}kg.
Recent activity: ${recentActivity || 'just started'}.
Generate one unique motivational message.`;

  try {
    return await callOpenAI(sysPrompt, userPrompt, 150);
  } catch {
    return null;
  }
}

/* ---------- AI Daily Tips ---------- */

export async function generateAITip(profile) {
  if (!hasApiKey()) return null;

  const sysPrompt = `You are FitMind AI. Give ONE specific, actionable health/fitness tip (max 20 words) 
based on the user's profile. Be practical and science-backed.`;

  const userPrompt = `Goal: ${profile.goal}, Sleep: ${profile.sleep}h, Water: ${profile.water}L, 
Exercise: ${profile.exerciseFreq}x/week. Generate one daily tip.`;

  try {
    return await callOpenAI(sysPrompt, userPrompt, 100);
  } catch {
    return null;
  }
}
