export interface Avatar {
  id: number;
  name: string;
  style: string;
  emoji: string;
  color: string;
  gradient: string;
}

export interface StudioState {
  selectedAvatar: number | null;
  script: string;
  topic: string;
  voice: VoiceStyle;
  language: string;
  speed: number;
}

export type VoiceStyle = "Friendly" | "Formal" | "Energetic" | "Calm" | "Authoritative";

export type Step = 0 | 1 | 2 | 3;

export interface GenerateScriptRequest {
  topic: string;
  voice: VoiceStyle;
  language: string;
}

export interface GenerateScriptResponse {
  script: string;
  error?: string;
}
