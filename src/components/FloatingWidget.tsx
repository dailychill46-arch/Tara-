import React, { useState } from 'react';
import { Mic, Sparkles, X, Minimize2 } from 'lucide-react';
import { ColorTheme } from '../types';

interface FloatingWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  onToggleListen: () => void;
  isListening: boolean;
  theme: ColorTheme;
}

const themeGlows: Record<ColorTheme, { bg: string; ring: string }> = {
  rose: { bg: 'from-pink-600 to-rose-600', ring: 'shadow-rose-500/50' },
  blue: { bg: 'from-cyan-500 to-blue-600', ring: 'shadow-cyan-500/50' },
  emerald: { bg: 'from-emerald-500 to-teal-600', ring: 'shadow-emerald-500/50' },
  amber: { bg: 'from-amber-500 to-orange-600', ring: 'shadow-amber-500/50' },
  purple: { bg: 'from-purple-500 to-fuchsia-600', ring: 'shadow-purple-500/50' },
  crimson: { bg: 'from-red-600 to-rose-700', ring: 'shadow-red-500/50' },
};

export const FloatingWidget: React.FC<FloatingWidgetProps> = ({
  isOpen,
  onClose,
  onToggleListen,
  isListening,
  theme,
}) => {
  const [isMinimized, setIsMinimized] = useState(false);
  const t = themeGlows[theme];

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end animate-bounceIn select-none">
      {isMinimized ? (
        <button
          onClick={() => setIsMinimized(false)}
          className={`w-14 h-14 rounded-full bg-gradient-to-tr ${t.bg} shadow-2xl ${t.ring} flex items-center justify-center text-white font-bold text-lg hover:scale-110 transition-transform cursor-pointer border-2 border-white/30`}
          title="तारा विजयन खोलें"
        >
          त
        </button>
      ) : (
        <div className="bg-slate-950/90 backdrop-blur-md border border-slate-700 rounded-2xl shadow-2xl p-3 flex flex-col items-center gap-3 w-48 text-center relative group">
          
          {/* Top Controls */}
          <div className="w-full flex items-center justify-between text-xs text-slate-400 px-1">
            <span className="font-semibold text-white flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-400" /> तारा लोगो
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsMinimized(true)}
                className="p-1 hover:text-white transition-colors"
                title="Minimize"
              >
                <Minimize2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onClose}
                className="p-1 hover:text-rose-400 transition-colors"
                title="Close Floating Widget"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Floating Orb Button */}
          <button
            onClick={onToggleListen}
            className={`relative w-20 h-20 rounded-full bg-gradient-to-tr ${t.bg} p-1 shadow-xl ${t.ring} hover:scale-105 active:scale-95 transition-transform flex items-center justify-center`}
          >
            <div className="w-full h-full rounded-full bg-slate-900 flex flex-col items-center justify-center text-white">
              <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${t.bg} flex items-center justify-center font-bold text-sm mb-1`}>
                त
              </div>
              <Mic className={`w-3.5 h-3.5 ${isListening ? 'text-red-400 animate-pulse' : 'text-slate-300'}`} />
            </div>
          </button>

          <span className="text-[11px] text-slate-300 font-medium">
            {isListening ? 'सुन रही हूँ...' : 'तारा से बात करें'}
          </span>
        </div>
      )}
    </div>
  );
};
