import React, { useState } from 'react';
import { Sparkles, MoreVertical, Smartphone, Volume2, HelpCircle } from 'lucide-react';
import { ColorTheme } from '../types';
import taraAvatar from '../assets/images/tara_assistant_avatar_1797490172618.jpg';

interface NavbarProps {
  theme: ColorTheme;
  onChangeTheme: (theme: ColorTheme) => void;
  onOpenSettings: () => void;
  voiceName: string;
  onChangeVoice: () => void;
  onOpenHelp: () => void;
}

const themeColors: { id: ColorTheme; name: string; bg: string }[] = [
  { id: 'rose', name: 'Rose', bg: 'bg-rose-500' },
  { id: 'blue', name: 'Blue', bg: 'bg-cyan-500' },
  { id: 'emerald', name: 'Emerald', bg: 'bg-emerald-500' },
  { id: 'amber', name: 'Amber', bg: 'bg-amber-500' },
  { id: 'purple', name: 'Purple', bg: 'bg-purple-500' },
  { id: 'crimson', name: 'Crimson', bg: 'bg-red-600' },
];

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onChangeTheme,
  onOpenSettings,
  voiceName,
  onChangeVoice,
  onOpenHelp,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full border-b border-slate-800 bg-slate-950/90 backdrop-blur-md sticky top-0 z-30 px-4 lg:px-8 py-3 flex items-center justify-between">
      {/* Brand with clean Tara Avatar */}
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-pink-500/50 shadow-lg shadow-pink-500/20">
          <img src={taraAvatar} alt="Tara AI" className="w-full h-full object-cover" />
        </div>
        <div>
          <h1 className="text-base font-bold text-white tracking-wide flex items-center gap-1.5">
            तारा (Tara) <span className="text-[10px] uppercase px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-400 border border-pink-500/30 font-semibold">Voice AI</span>
          </h1>
          <p className="text-xs text-slate-400">मीठी आवाज़ वाली पर्सनल असिस्टेंट</p>
        </div>
      </div>

      {/* Top Right Three Dot Menu & Quick Controls */}
      <div className="flex items-center gap-3 relative">
        <button
          onClick={onOpenHelp}
          title="Public App Benefits"
          className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl border border-slate-800 transition-colors hidden sm:flex items-center gap-1.5 text-xs"
        >
          <HelpCircle className="w-4 h-4 text-indigo-400" />
          <span>फायदा</span>
        </button>

        {/* Three Dot Menu Button */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            title="Settings & Menu"
            className="p-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl border border-slate-700 transition-colors shadow-md flex items-center justify-center"
          >
            <MoreVertical className="w-5 h-5 text-indigo-400" />
          </button>

          {/* Dropdown Menu */}
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-3 z-50 animate-fadeIn space-y-2">
              <div className="px-3 py-2 border-b border-slate-800 text-xs font-bold text-slate-300">
                तारा सेटिंग्स और विकल्प (Settings)
              </div>

              <button
                onClick={() => { setMenuOpen(false); onOpenSettings(); }}
                className="w-full text-left px-3 py-2 hover:bg-slate-800 rounded-xl text-xs text-white flex items-center gap-2 transition-colors"
              >
                <Smartphone className="w-4 h-4 text-emerald-400" />
                <span>मोबाइल 12 सेटिंग्स और ब्रिज</span>
              </button>

              <button
                onClick={() => { setMenuOpen(false); onChangeVoice(); }}
                className="w-full text-left px-3 py-2 hover:bg-slate-800 rounded-xl text-xs text-white flex items-center gap-2 transition-colors"
              >
                <Volume2 className="w-4 h-4 text-indigo-400" />
                <span>आवाज़ टोन बदलें ({voiceName})</span>
              </button>

              <div className="pt-2 border-t border-slate-800 px-3">
                <span className="text-[11px] text-slate-400 block mb-1.5">कलर थीम चुनें:</span>
                <div className="flex items-center gap-1.5">
                  {themeColors.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => { onChangeTheme(c.id); setMenuOpen(false); }}
                      className={`w-6 h-6 rounded-full ${c.bg} transition-transform ${
                        theme === c.id ? 'scale-110 ring-2 ring-white' : 'opacity-70 hover:opacity-100'
                      }`}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
