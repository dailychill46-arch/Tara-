import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { TaraOrb } from './components/TaraOrb';
import { HtmlRunnerModal } from './components/HtmlRunnerModal';
import { DeviceSettingsModal } from './components/DeviceSettingsModal';
import { FloatingWidget } from './components/FloatingWidget';
import { ColorTheme, DeviceSetting } from './types';
import { Sparkles, Code, Volume2, Youtube, Facebook, Chrome, Mail, HelpCircle, ExternalLink } from 'lucide-react';

const initialSettings: DeviceSetting[] = [
  { id: 'mic_perm', title: 'Microphone Permission', description: 'Always allow voice listening for hands-free control', enabled: true, category: 'Audio' },
  { id: 'wake_word', title: 'Wake Word ("Hey Tara / तारा सुनो")', description: 'Listen for voice activation keyword automatically', enabled: true, category: 'Voice' },
  { id: 'floating_logo', title: 'Floating Screen Logo', description: 'Keep Tara glowing logo visible on screen as widget', enabled: true, category: 'Display' },
  { id: 'sweet_voice', title: 'Sweet Female Voice Pitch', description: 'Optimize TTS voice tone for warm melodious sound', enabled: true, category: 'Audio' },
  { id: 'bg_listener', title: 'Background Audio Service', description: 'Run voice bridge service when app is minimized', enabled: true, category: 'System' },
  { id: 'auto_launch', title: 'Auto-Start on Device Boot', description: 'Launch Tara automatically when mobile browser opens', enabled: true, category: 'System' },
  { id: 'haptic_feedback', title: 'Haptic Touch Response', description: 'Vibrate device slightly on voice recognition events', enabled: true, category: 'Hardware' },
  { id: 'html_auto_run', title: 'Auto-Run Generated HTML', description: 'Instantly launch generated HTML apps in live runner', enabled: true, category: 'Developer' },
  { id: 'bluetooth_sync', title: 'Bluetooth Audio Routing', description: 'Route Tara sweet voice to connected earphone/speaker', enabled: true, category: 'Audio' },
  { id: 'offline_cache', title: 'Offline Voice Commands', description: 'Cache basic navigation commands locally', enabled: true, category: 'Storage' },
  { id: 'volume_boost', title: 'Smart Volume Boost', description: 'Adjust speech volume automatically based on ambient noise', enabled: true, category: 'Audio' },
  { id: 'dark_theme_sync', title: 'Dynamic Theme Glow', description: 'Match device accent color filters automatically', enabled: true, category: 'Display' },
];

export default function App() {
  const [latestReply, setLatestReply] = useState<string>(
    'नमस्ते! मैं तारा हूँ, आपकी मीठी आवाज़ वाली पर्सनल असिस्टेंट। ऊपर थ्री-डॉट मेनू से सेटिंग्स देखें, और बोलिए क्या करना है - YouTube, Facebook, Chrome, Gmail या कोई HTML ऐप!'
  );
  const [latestCode, setLatestCode] = useState<string | null>(null);
  const [theme, setTheme] = useState<ColorTheme>('rose');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  
  // Settings & Modals
  const [settings, setSettings] = useState<DeviceSetting[]>(initialSettings);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [floatingOpen, setFloatingOpen] = useState(true);
  const [helpModalOpen, setHelpModalOpen] = useState(false);
  
  // HTML Runner
  const [htmlModalOpen, setHtmlModalOpen] = useState(false);
  const [currentHtmlCode, setCurrentHtmlCode] = useState<string>('');

  // Voice Tone Selection
  const voices = ['Tara Sweet (Hindi/EN)', 'Kavya Soft (Hinglish)', 'Aarohi Melodic'];
  const [voiceIndex, setVoiceIndex] = useState(0);

  const recognitionRef = useRef<any>(null);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'hi-IN';

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setIsListening(false);
        if (transcript.trim()) {
          handleUserMessage(transcript);
        }
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleListen = () => {
    if (!recognitionRef.current) {
      alert('Speech Recognition is supported in Chrome/Edge browsers.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        console.error(err);
      }
    }
  };

  // Text to Speech with Sweet Voice
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'hi-IN';
    utterance.rate = 1.0;
    utterance.pitch = 1.25; // Sweet melodious pitch

    const voicesList = window.speechSynthesis.getVoices();
    const hindiOrIndianVoice = voicesList.find(v => v.lang.includes('hi') || v.lang.includes('IN') || v.name.includes('Google') || v.name.includes('Natural'));
    if (hindiOrIndianVoice) {
      utterance.voice = hindiOrIndianVoice;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleUserMessage = async (text: string) => {
    setIsThinking(true);
    setLatestCode(null);

    const lower = text.toLowerCase();
    
    // Handle App & Web Navigation Commands
    if (lower.includes('youtube') || lower.includes('यूट्यूब')) {
      if (lower.includes('search') || lower.includes('सर्च') || lower.includes('गाना') || lower.includes('song')) {
        const query = text.replace(/youtube|पर|पे|सर्च|करो|गाना/gi, '').trim();
        window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(query || 'songs')}`, '_blank');
        respondToUser(`जी हाँ! मैंने YouTube पर "${query || 'songs'}" खोज दिया है।`);
      } else {
        window.open('https://youtube.com', '_blank');
        respondToUser('जी हाँ! मैंने YouTube खोल दिया है।');
      }
      return;
    }

    if (lower.includes('facebook') || lower.includes('फेसबुक')) {
      window.open('https://facebook.com', '_blank');
      respondToUser('जी! Facebook खोल दिया गया है।');
      return;
    }

    if (lower.includes('chrome') || lower.includes('गूगल क्रोम') || lower.includes('google')) {
      const query = text.replace(/chrome|google|गूगल|सर्च|करो/gi, '').trim();
      if (query) {
        window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank');
        respondToUser(`मैंने Google पर "${query}" खोज दिया है।`);
      } else {
        window.open('https://google.com', '_blank');
        respondToUser('Google खोल दिया गया है।');
      }
      return;
    }

    if (lower.includes('gmail') || lower.includes('जीमेल') || lower.includes('email') || lower.includes('मेल')) {
      window.open('https://mail.google.com', '_blank');
      respondToUser('जी! Gmail सेटअप और इनबॉक्स खोल दिया गया है। आप पासवर्ड अपने सुरक्षित रूप से दर्ज कर सकते हैं।');
      return;
    }

    try {
      const res = await fetch('/api/tara', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: text, history: [] })
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error);

      setLatestReply(data.reply);
      setLatestCode(data.code || null);
      setIsThinking(false);

      const cleanReply = data.reply.replace(/```[\s\S]*?```/g, 'मैंने HTML ऐप तैयार कर दिया है।').replace(/[*#_]/g, '');
      speakText(cleanReply);

      if (data.code) {
        setCurrentHtmlCode(data.code);
        const autoRunSetting = settings.find(s => s.id === 'html_auto_run');
        if (autoRunSetting?.enabled) {
          setTimeout(() => setHtmlModalOpen(true), 1200);
        }
      }

    } catch (err: any) {
      console.error(err);
      setIsThinking(false);
      const errReply = 'माफ़ कीजिए, सर्वर से जुड़ने में थोड़ी दिक्कत आई। कृपया दोबारा बोलिए।';
      setLatestReply(errReply);
      speakText(errReply);
    }
  };

  const respondToUser = (reply: string) => {
    setIsThinking(false);
    setLatestReply(reply);
    speakText(reply);
  };

  const toggleSetting = (id: string) => {
    setSettings(prev => prev.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
  };

  const cycleVoice = () => {
    const nextIdx = (voiceIndex + 1) % voices.length;
    setVoiceIndex(nextIdx);
    speakText(`नमस्ते, अब मेरी आवाज़ ${voices[nextIdx]} हो गई है!`);
  };

  const quickActions = [
    { label: 'YouTube सर्च करो', icon: <Youtube className="w-4 h-4 text-red-400" />, prompt: 'YouTube पर गाना सर्च करो' },
    { label: 'Facebook खोलो', icon: <Facebook className="w-4 h-4 text-blue-400" />, prompt: 'Facebook खोलो' },
    { label: 'Gmail सेटअप', icon: <Mail className="w-4 h-4 text-amber-400" />, prompt: 'Gmail खोलो' },
    { label: 'HTML ऐप बनाओ', icon: <Code className="w-4 h-4 text-emerald-400" />, prompt: 'एक शानदार कैलकुलेटर का HTML ऐप बनाओ और चलाओ' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white relative overflow-x-hidden">
      
      {/* Background Glow Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />

      {/* Navbar with Clean Avatar & Three Dot Menu */}
      <Navbar
        theme={theme}
        onChangeTheme={setTheme}
        onOpenSettings={() => setSettingsOpen(true)}
        voiceName={voices[voiceIndex]}
        onChangeVoice={cycleVoice}
        onOpenHelp={() => setHelpModalOpen(true)}
      />

      {/* Main Live Voice Container (No bottom text input search bar!) */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 flex flex-col items-center justify-between z-10">
        
        {/* Quick Voice Command Chips */}
        <div className="w-full flex items-center justify-center gap-2 flex-wrap mb-4">
          {quickActions.map((act, i) => (
            <button
              key={i}
              onClick={() => handleUserMessage(act.prompt)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-900/90 border border-slate-700/80 text-xs font-medium text-slate-200 hover:border-indigo-500 hover:bg-slate-800 transition-all shadow-md active:scale-95"
            >
              {act.icon}
              {act.label}
            </button>
          ))}
        </div>

        {/* Tara Voice Orb & Female Avatar (Centerpiece) */}
        <div className="w-full flex flex-col items-center justify-center my-4">
          <TaraOrb
            isListening={isListening}
            isSpeaking={isSpeaking}
            isThinking={isThinking}
            theme={theme}
            onToggleListen={toggleListen}
            voiceName={voices[voiceIndex]}
          />
        </div>

        {/* Live Spoken Response Display */}
        <div className="w-full max-w-2xl bg-slate-900/80 backdrop-blur-md border border-slate-700/80 rounded-2xl p-5 my-4 shadow-2xl relative">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
            <span className="text-xs font-bold text-pink-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> तारा की मीठी आवाज़ (Live Voice)
            </span>
            <button
              onClick={() => speakText(latestReply)}
              title="Repeat Voice"
              className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors flex items-center gap-1 text-xs"
            >
              <Volume2 className="w-3.5 h-3.5 text-indigo-400" /> दोबारा सुनें
            </button>
          </div>

          <div className="text-sm md:text-base text-slate-100 leading-relaxed font-medium">
            {latestReply}
          </div>

          {latestCode && (
            <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between bg-slate-950/50 p-3 rounded-xl">
              <span className="text-xs text-emerald-400 font-mono flex items-center gap-1.5">
                <Code className="w-4 h-4" /> HTML ऐप कोड तैयार है
              </span>
              <button
                onClick={() => setHtmlModalOpen(true)}
                className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 shadow-lg"
              >
                <ExternalLink className="w-3.5 h-3.5" /> ऐप चलाएं (Run App)
              </button>
            </div>
          )}
        </div>

        <div className="text-center text-xs text-slate-500 mt-2">
          माइक बटन पर टैप करें या ऊपर थ्री-डॉट (⋮) से सेटिंग्स कॉन्फ़िगर करें।
        </div>
      </main>

      {/* Floating Logo Widget */}
      <FloatingWidget
        isOpen={floatingOpen}
        onClose={() => setFloatingOpen(false)}
        onToggleListen={toggleListen}
        isListening={isListening}
        theme={theme}
      />

      {/* HTML Runner Modal */}
      <HtmlRunnerModal
        isOpen={htmlModalOpen}
        code={currentHtmlCode}
        theme={theme}
        onClose={() => setHtmlModalOpen(false)}
        onUpdateCode={setCurrentHtmlCode}
      />

      {/* Device Settings Modal */}
      <DeviceSettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        onToggleSetting={toggleSetting}
      />

      {/* Help / Public Benefit Modal */}
      {helpModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-2xl p-6 shadow-2xl relative">
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400" /> ऐप को पब्लिक करने का फायदा
            </h3>
            <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
              <p>1. **मोबाइल पर सीधा चलना**: जब आप इस ऐप को पब्लिक करेंगे, तो आपको एक लाइव लिंक मिलेगा जिसे आप अपने मोबाइल के क्रोम (Chrome) या सफारी (Safari) ब्राउज़र में खोल सकते हैं।</p>
              <p>2. **मीठी आवाज़ और लोगो**: आपके मोबाइल पर भी तारा की वही मीठी आवाज़ सुनाई देगी और स्क्रीन पर उसका सुंदर फोटो लोगो दिखाई देगा।</p>
              <p>3. **होम स्क्रीन पर जोड़ें (Add to Home Screen)**: मोबाइल ब्राउज़र की सेटिंग से 'Add to Home Screen' करने पर यह बिल्कुल असली मोबाइल ऐप की तरह काम करेगा!</p>
            </div>
            <button
              onClick={() => setHelpModalOpen(false)}
              className="mt-6 w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium transition-colors shadow-lg"
            >
              समझ गया (Got It)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
