export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  code?: string | null;
  timestamp: Date;
}

export type ColorTheme = 'rose' | 'blue' | 'emerald' | 'amber' | 'purple' | 'crimson';

export interface DeviceSetting {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
  category: string;
}
