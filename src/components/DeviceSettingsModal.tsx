import React, { useState } from 'react';
import { X, Smartphone, ShieldCheck, Cpu, Wifi, Volume2, Bell, Sparkles, CheckCircle2, Lock } from 'lucide-react';
import { DeviceSetting } from '../types';

interface DeviceSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: DeviceSetting[];
  onToggleSetting: (id: string) => void;
}

export const DeviceSettingsModal: React.FC<DeviceSettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onToggleSetting,
}) => {
  const [activeTab, setActiveTab] = useState<'settings' | 'bridge'>('settings');

  if (!isOpen) return null;

  const enabledCount = settings.filter((s) => s.enabled).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-3xl h-[80vh] rounded-2xl flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-3">
            <Smartphone className="w-6 h-6 text-indigo-400" />
            <div>
              <h2 className="text-lg font-bold text-white">मोबाइल सेटिंग्स और डिवाइस ब्रिज (Device Setup)</h2>
              <p className="text-xs text-slate-400">तारा को अपने मोबाइल सिस्टम से जोड़ने के लिए 12 सेटिंग्स</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 bg-slate-800 hover:bg-rose-600 text-slate-200 rounded-lg transition-colors border border-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Status Banner */}
        <div className="bg-gradient-to-r from-indigo-900/40 via-purple-900/40 to-slate-900 px-6 py-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <div>
              <span className="text-sm font-semibold text-white">
                Device Connection Status: <span className={enabledCount >= 8 ? 'text-emerald-400' : 'text-amber-400'}>
                  {enabledCount >= 8 ? 'Fully Synced & Connected' : `${enabledCount}/12 Settings Active`}
                </span>
              </span>
              <p className="text-xs text-slate-400">सभी 12 सेटिंग्स ऑन करने पर तारा आपके मोबाइल से पूरी तरह जुड़ जाएगी।</p>
            </div>
          </div>

          <button
            onClick={() => settings.forEach(s => !s.enabled && onToggleSetting(s.id))}
            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs rounded-lg font-medium transition-colors"
          >
            Enable All
          </button>
        </div>

        {/* Settings List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {settings.map((setting) => (
              <div
                key={setting.id}
                onClick={() => onToggleSetting(setting.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                  setting.enabled
                    ? 'bg-slate-800/80 border-indigo-500/50 shadow-md shadow-indigo-500/10'
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg mt-0.5 ${setting.enabled ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-400'}`}>
                    {setting.id.includes('mic') ? <Volume2 className="w-4 h-4" /> :
                     setting.id.includes('wake') ? <Sparkles className="w-4 h-4" /> :
                     setting.id.includes('widget') ? <Smartphone className="w-4 h-4" /> :
                     setting.id.includes('notif') ? <Bell className="w-4 h-4" /> :
                     <Cpu className="w-4 h-4" />}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                      {setting.title}
                      {setting.enabled && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">{setting.description}</p>
                    <span className="inline-block mt-2 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {setting.category}
                    </span>
                  </div>
                </div>

                <div className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={setting.enabled}
                    onChange={() => onToggleSetting(setting.id)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-400">तारा मोबाइल ब्रिज सुरक्षित रूप से आपके ब्राउज़र और डिवाइस एपीआई से कनेक्ट रहता है।</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-colors"
          >
            सहेजें और बंद करें (Save)
          </button>
        </div>
      </div>
    </div>
  );
};
