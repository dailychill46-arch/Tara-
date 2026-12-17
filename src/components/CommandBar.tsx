import React, { useState } from 'react';
import { Send, Mic, Sparkles, Youtube, Globe, Music, Code } from 'lucide-react';
import { ColorTheme } from '../types';

interface CommandBarProps {
  onSendMessage: (text: string) => void;
  isListening: boolean;
  onToggleListen: () => void;
  theme: ColorTheme;
}

const themeBtn: Record<ColorTheme, string> = {
  rose: 'bg-rose-600 hover:bg-rose-500 text-white',
  blue: 'bg-blue-600 hover:bg-blue-500 text-white',
  emerald: 'bg-emerald-600 hover:bg-emerald-500 text-white',
  amber: 'bg-amber-600 hover:bg-amber-500 text-white',
  purple: 'bg-purple-600 hover:bg-purple-500 text-white',
  crimson: 'bg-red-600 hover:bg-red-500 text-white',
};

export const CommandBar: React.FC<CommandBarProps> = ({
  onSendMessage,
  isListening,
  onToggleListen,
  theme,
}) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSendMessage(input);
    setInput('');
  };

  const quickCommands = [
    { label: 'YouTube खोलो', icon: <Youtube className="w-3.5 h-3.5 text-red-400" />, text: 'YouTube खोल दो' },
    { label: 'HTML कैलकुलेटर बनाओ', icon: <Code className="w-3.5 h-3.5 text-emerald-400" />, text: 'एक खूबसूरत कैलकुलेटर का HTML ऐप बनाओ और चलाओ' },
    { label: 'गाना बजाओ', icon: <Music className="w-3.5 h-3.5 text-amber-400" />, text: 'कोई सुरीला गाना बजाओ' },
    { label: 'Google खोलो', icon: <Globe className="w-3.5 h-3.5 text-blue-400" />, text: 'Google खोजो' },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      {/* Quick Suggestions */}
      <div className="flex items-center justify-center gap-2 flex-wrap mb-4">
        {quickCommands.map((cmd, i) => (
          <button
            key={i}
            onClick={() => onSendMessage(cmd.text)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/80 text-xs font-medium text-slate-200 hover:border-slate-500 hover:bg-slate-800 transition-all shadow-sm"
          >
            {cmd.icon}
            {cmd.label}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <div className="absolute left-3 text-slate-400 pointer-events-none">
          <Sparkles className="w-5 h-5 text-indigo-400" />
        </div>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="तारा से बात करें (उदा: YouTube खोलो, HTML ऐप बनाओ...)"
          className="w-full bg-slate-900/90 backdrop-blur-md border border-slate-700 rounded-full py-3.5 pl-12 pr-28 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-indigo-500 shadow-xl transition-all"
        />

        <div className="absolute right-2 flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleListen}
            title={isListening ? 'Stop Listening' : 'Start Voice Input'}
            className={`p-2.5 rounded-full transition-all ${
              isListening ? 'bg-red-500 text-white animate-pulse shadow-lg shadow-red-500/50' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
            }`}
          >
            <Mic className="w-4 h-4" />
          </button>

          <button
            type="submit"
            disabled={!input.trim()}
            className={`p-2.5 rounded-full transition-all ${themeBtn[theme]} disabled:opacity-50 disabled:cursor-not-allowed shadow-lg`}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};
