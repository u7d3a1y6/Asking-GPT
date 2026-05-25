import { MemoryFact, Flashcard, WorkoutPlan, MealRecipe, DeviceState } from "./types";

export interface ModeConfig {
  id: string;
  name: string;
  badge: string;
  themeColor: string;
  accentBg: string; // Tailwind class
  accentText: string; // Tailwind class
  icon: string;
  description: string;
}

export const WORKSPACE_MODES: ModeConfig[] = [
  {
    id: "general",
    name: "General askingGPT Chat",
    badge: "asking 3.5",
    themeColor: "#4f46e5",
    accentBg: "bg-indigo-950/40 border-indigo-500/30",
    accentText: "text-indigo-400",
    icon: "Sparkles",
    description: "Multi-modal converse with emotion controls & automatic system integrations."
  },
  {
    id: "spen",
    name: "S-Pen Smart Board",
    badge: "OCR & Draw",
    themeColor: "#06b6d4",
    accentBg: "bg-cyan-950/40 border-cyan-500/30",
    accentText: "text-cyan-400",
    icon: "PenTool",
    description: "Draw or handwrite with hover-pressure triggers. Translate sketch coordinates to prompt OCR!"
  },
  {
    id: "memory",
    name: "Long-Term Memory",
    badge: "Persistent facts",
    themeColor: "#10b981",
    accentBg: "bg-emerald-950/40 border-emerald-500/30",
    accentText: "text-emerald-400",
    icon: "Database",
    description: "Instruct askingGPT once. Manage, edit, and audit key facts that inject in every core answer."
  },
  {
    id: "voice",
    name: "Emotional Audio Lab",
    badge: "Voice synthesis",
    themeColor: "#ec4899",
    accentBg: "bg-pink-950/40 border-pink-500/30",
    accentText: "text-pink-400",
    icon: "Radio",
    description: "Low-latency vocalization matching 5 simulated emotional presets (Somber to Cheerful)."
  },
  {
    id: "screen",
    name: "Live Screen Monitor",
    badge: "Dynamic Eye",
    themeColor: "#eab308",
    accentBg: "bg-yellow-950/40 border-yellow-500/30",
    accentText: "text-yellow-400",
    icon: "Eye",
    description: "Map live application interfaces, screenshots, or dashboard analytics to suggest strategic guides."
  },
  {
    id: "video",
    name: "Media Timeline Editor",
    badge: "Video gen & edit",
    themeColor: "#ef4444",
    accentBg: "bg-red-950/40 border-red-500/30",
    accentText: "text-red-400",
    icon: "Video",
    description: "No-limit rendering engine. Edit tracks, configure aspect ratios, compile advanced keyframes."
  },
  {
    id: "creative",
    name: "Creative Upgrades",
    badge: "Dynamic Temp",
    themeColor: "#a855f7",
    accentBg: "bg-purple-950/40 border-purple-500/30",
    accentText: "text-purple-400",
    icon: "Pen",
    description: "Dial up imagination sliders (Conservative to Dreamer). Preset cyber fiction structures."
  },
  {
    id: "study",
    name: "Study Hall Desk",
    badge: "Learn loop",
    themeColor: "#f97316",
    accentBg: "bg-orange-950/40 border-orange-500/30",
    accentText: "text-orange-400",
    icon: "BookOpen",
    description: "Generate instant Quiz decks, study trackers, and circular visual Pomodoro timers."
  },
  {
    id: "gaming",
    name: "Game Strategy Intel",
    badge: "Tactics HUD",
    themeColor: "#3b82f6",
    accentBg: "bg-blue-950/40 border-blue-500/30",
    accentText: "text-blue-400",
    icon: "Gamepad2",
    description: "Map hotspots, strategize boss fights, and read level-solving real-time metrics."
  },
  {
    id: "health",
    name: "Health & Fitness Coach",
    badge: "Coaching",
    themeColor: "#84cc16",
    accentBg: "bg-lime-950/40 border-lime-500/30",
    accentText: "text-lime-400",
    icon: "Activity",
    description: "Construct nutritional macros calendars, workout schedules, and metabolic burn goals."
  }
];

export const INITIAL_FLASHCARDS: Flashcard[] = [
  { id: "fc1", question: "What represents the 'Thinking token' in Gemini 3.5?", answer: "The model integrates chain-of-thought tokens inside maxOutputTokens config.", difficulty: "medium" },
  { id: "fc2", question: "How is S-Pen pressure simulated on web canvas?", answer: "By capturing developer touch force API or cursor tilt multipliers.", difficulty: "hard" },
  { id: "fc3", question: "What is the difference between image editing model types?", answer: "gemini-2.5-flash-image handles image edit prompts directly via inline prompt arrays.", difficulty: "easy" }
];

export const INITIAL_WORKOUTS: WorkoutPlan[] = [
  {
    id: "w1",
    name: "Metabolic Aerobic Burn",
    duration: "45 Minutes",
    calories: 420,
    steps: ["Warmup joint circles (5 min)", "Kettlebell swings (4 sets x 15 reps)", "Push-up clusters with strict form", "Plank intervals for high-velocity focus"]
  },
  {
    id: "w2",
    name: "Strength Power Routine",
    duration: "50 Minutes",
    calories: 350,
    steps: ["Barbell squat reps", "Overhead structural presses", "Weighted pullups", "Core stabilization drills"]
  }
];

export const INITIAL_MEALS: MealRecipe[] = [
  { id: "m1", day: "Monday", mealType: "breakfast", title: "Avocado Egg toast & Salmon", calories: 450, ingredients: ["2 Slices sourdough", "1/2 Fresh ripe avocado", "2 Cage-free eggs", "50g Smoked salmon"] },
  { id: "m2", day: "Monday", mealType: "lunch", title: "Quinoa Chicken Bowl", calories: 650, ingredients: ["150g Grilled chicken breast", "1 Cup cooked tri-color quinoa", "Steamed broccoli", "Tahini lemon drizzle"] },
  { id: "m3", day: "Monday", mealType: "dinner", title: "Pan-Seared sea-bass with asparagus", calories: 480, ingredients: ["1 Filet wild sea-bass", "1 Bunch asparagus spears", "Parsnip puree"] }
];

export const INITIAL_DEVICES: DeviceState[] = [
  { id: "d1", name: "Galaxy S24 Ultra", platform: "Mobile", status: "connected", lastSync: "Sync active (1s ago)" },
  { id: "d2", name: "Galaxy Tab S9 Plus", platform: "Tablet", status: "connected", lastSync: "Sync active (15s ago)" },
  { id: "d3", name: "askingGPT Hub Station", platform: "Hub", status: "offline", lastSync: "Offline queueing" }
];

export const STORY_TEMPLATES = [
  { id: "cyber", title: "Neon Rust Cyberpunk", outline: "An S-Pen drawing artist hacks central city billboards using neural vector ink." },
  { id: "scifi", title: "Singularity Chronos", outline: "An AI companion discovers its long-term memory fact sheets have listed events that haven't occurred yet." },
  { id: "fantasy", title: "Chronicles of Amber", outline: "In a world with no technology, an ancient crystal mirrors user thoughts exactly." }
];

export const GAME_TACTICS_PRESETS = [
  { name: "Optimal Pathfinding Graph", coords: "A[0,0] ➡️ B[5,10] ➡️ C[12,-4]", strategy: "Trigger full sprint. Map shows enemy vision cone covers corridor B." },
  { name: "Boss Phase Overlap", coords: "Zone X Center, Radius 8px", strategy: "When boss raises visual laser matrix, retreat to the coordinates drawn with S-Pen." }
];

export const VOICE_PROFILES = [
  { name: "Zephyr", description: "Soft, warm, intellectual, slightly holographic (Recommended)" },
  { name: "Kore", description: "Energetic, clear, high-velocity coach" },
  { name: "Puck", description: "Creative, mysterious storytelling storyteller" },
  { name: "Fenrir", description: "Deep, resonant, low frequencies" }
];
