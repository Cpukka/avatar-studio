import { Avatar, VoiceStyle } from "@/app/lib/types";

export const AVATARS: Avatar[] = [
  { id: 1, name: "Alex",   style: "Professional Male",  emoji: "👨‍💼", color: "#38bdf8", gradient: "from-sky-500/20 to-blue-600/10" },
  { id: 2, name: "Sophia", style: "Executive Female",   emoji: "👩‍💼", color: "#a78bfa", gradient: "from-violet-500/20 to-purple-600/10" },
  { id: 3, name: "Marcus", style: "Creative Director",  emoji: "🧑‍🎨", color: "#fb923c", gradient: "from-orange-500/20 to-amber-600/10" },
  { id: 4, name: "Zara",   style: "Tech Presenter",     emoji: "👩‍💻", color: "#f472b6", gradient: "from-pink-500/20 to-rose-600/10" },
  { id: 5, name: "Kai",    style: "Animated Character", emoji: "🤖",   color: "#34d399", gradient: "from-emerald-500/20 to-teal-600/10" },
  { id: 6, name: "Nova",   style: "News Anchor",        emoji: "🎙️",  color: "#fb7185", gradient: "from-red-500/20 to-rose-600/10" },
];

export const VOICES: VoiceStyle[] = [
  "Friendly", "Formal", "Energetic", "Calm", "Authoritative",
];

export const LANGUAGES: string[] = [
  "English", "Spanish", "French", "German", "Japanese", "Portuguese", "Mandarin", "Arabic",
];

export const STEPS = ["Avatar", "Script", "Voice & Style", "Preview"] as const;

export const MAX_SCRIPT_LENGTH = 500;
