import React from 'react';
import { Mic, MicOff, Volume2, Sparkles, Radio } from 'lucide-react';
import { ColorTheme } from '../types';
import taraAvatar from '../assets/images/tara_assistant_avatar_1797490172618.jpg';

interface TaraOrbProps {
  isListening: boolean;
  isSpeaking: boolean;
  isThinking: boolean;
  theme: ColorTheme;
  onToggleListen: () => void;
  voiceName: string;
}

const themeGlows: Record<ColorTheme, { ring: string; bg: string; text: string; gradient: string }> = {
  rose: { ring: 'from-pink-500 to-rose-500', bg: 'bg-rose-500/20', text: 'text-rose-400', gradient: 'from-pink-600 via-rose-500 to-red-500' },
  blue: { ring: 'from-cyan-400 to-blue-600', bg: 'bg-blue-500/20', text: 'text-cyan-400', gradient: 'from-cyan-400 via-blue-500 to-indigo-600' },
  emerald: { ring: 'from-emerald-400 to-teal-600', bg: 'bg-emerald-500/20', text: 'text-emerald-400', gradient: 'from-emerald-400 via-teal-500 to-green-600' },
  amber: { ring: 'from-amber-400 to-orange-600', bg: 'bg-amber-500/20', text: 'text-amber-400', gradient: 'from-amber-400 via-orange-500 to-yellow-600' },
  purple: { ring: 'from-purple-400 to-fuchsia-600', bg: 'bg-purple-500/20', text: 'text-purple-400', gradient: 'from-purple-400 via-fuchsia-500 to-violet-600' },
  crimson: { ring: 'from-red-500 to-rose-700', bg: 'bg-red-500/20', text: 'text-red-400', gradient: 'from-red-500 via-rose-600 to-pink-700' },
};

export const TaraOrb: React.FC<TaraOrbProps> = ({
  isListening,
  isSpeaking,
  isThinking,
  theme,
  onToggleListen,
  voiceName,
}) => {
  const t = themeGlows[theme];

  return (
    <div className="flex flex-col items-center justify-center py-4 select-none">
      <div className="relative flex items-center justify-center">
        {/* Outer glowing pulsing rings */}
        {(isListening || isSpeaking || isThinking) && (
          <>
            <div className={`absolute w-64 h-64 rounded-full ${t.bg} animate-ping opacity-30 duration-1000`} />
            <div className={`absolute w-80 h-80 rounded-full ${t.bg} animate-pulse opacity-25 duration-700`} />
            <div className={`absolute w-96 h-96 rounded-full border border-current opacity-20 ${t.text} animate-spin duration-[15s]`} />
          </>
        )}

        {/* Core Tara Orb Button with Female Assistant Portrait */}
        <button
          onClick={onToggleListen}
          className={`relative z-10 w-56 h-56 rounded-full bg-gradient-to-br ${t.gradient} p-1.5 shadow-2xl transition-transform duration-300 hover:scale-105 active:scale-95 group focus:outline-none`}
          title={isListening ? 'तारा सुन रही है... (Listening)' : 'तारा से बात करने के लिए टैप करें'}
        >
          <div className="w-full h-full rounded-full overflow-hidden relative flex items-center justify-center bg-slate-950 group-hover:opacity-95 transition-opacity">
            <img
              src={taraAvatar}
              alt="Tara AI Assistant"
              className="w-full h-full object-cover filter brightness-105 contrast-110 group-hover:scale-110 transition-transform duration-700"
            />
            {/* Dark gradient overlay for gorgeous look */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent opacity-80" />

            {/* Live Indicator Badge on Avatar */}
            <div className="absolute bottom-4 flex flex-col items-center text-center px-2">
              <div className="flex items-center gap-1.5 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 shadow-lg">
                {isThinking ? (
                  <Sparkles className={`w-3.5 h-3.5 ${t.text} animate-spin`} />
                ) : isSpeaking ? (
                  <Volume2 className={`w-3.5 h-3.5 ${t.text} animate-bounce`} />
                ) : isListening ? (
                  <Radio className={`w-3.5 h-3.5 text-red-400 animate-pulse`} />
                ) : (
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                )}
                <span className="text-[11px] font-bold text-white tracking-wide">
                  {isListening ? 'सुन रही हूँ...' : isThinking ? 'सोच रही हूँ...' : isSpeaking ? 'बोल रही हूँ...' : 'तारा (Tara)'}
                </span>
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* Voice Status & Waveform Simulation */}
      <div className="mt-5 flex flex-col items-center">
        <div className="flex items-center gap-1.5 h-7">
          {[14, 28, 42, 20, 34, 25, 40, 18, 30, 22].map((h, i) => (
            <div
              key={i}
              className={`w-1 rounded-full transition-all duration-300 ${
                isListening || isSpeaking
                  ? `bg-gradient-to-t ${t.ring} animate-pulse`
                  : 'bg-slate-700 h-2'
              }`}
              style={{
                height: isListening || isSpeaking ? `${Math.max(10, (h * Math.random() * 1.5))}px` : '8px',
                animationDelay: `${i * 90}ms`
              }}
            />
          ))}
        </div>
        <p className="text-sm text-slate-200 mt-2 font-medium text-center">
          {isListening
            ? 'बोलिए, तारा सुन रही है...'
            : isSpeaking
            ? 'तारा मीठी आवाज़ में बोल रही है...'
            : 'तारा को आवाज़ दें या बटन दबाएं'}
        </p>
        <span className="text-xs text-slate-400 mt-1">
          Sweet Voice Tone: <span className={t.text}>{voiceName}</span>
        </span>
      </div>
    </div>
  );
};
