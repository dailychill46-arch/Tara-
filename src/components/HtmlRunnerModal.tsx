import React, { useState, useEffect, useRef } from 'react';
import { X, Play, Code, Download, ExternalLink, RefreshCw, Smartphone, Monitor } from 'lucide-react';
import { ColorTheme } from '../types';

interface HtmlRunnerModalProps {
  isOpen: boolean;
  code: string;
  theme: ColorTheme;
  onClose: () => void;
  onUpdateCode: (newCode: string) => void;
}

export const HtmlRunnerModal: React.FC<HtmlRunnerModalProps> = ({
  isOpen,
  code,
  theme,
  onClose,
  onUpdateCode,
}) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  const [editableCode, setEditableCode] = useState(code);
  const [viewMode, setViewMode] = useState<'responsive' | 'mobile'>('responsive');
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    setEditableCode(code);
  }, [code]);

  useEffect(() => {
    if (activeTab === 'preview' && iframeRef.current) {
      const doc = iframeRef.current.contentDocument;
      if (doc) {
        doc.open();
        doc.write(editableCode);
        doc.close();
      }
    }
  }, [editableCode, activeTab, isOpen]);

  if (!isOpen) return null;

  const handleRun = () => {
    if (iframeRef.current) {
      const doc = iframeRef.current.contentDocument;
      if (doc) {
        doc.open();
        doc.write(editableCode);
        doc.close();
      }
    }
  };

  const handleDownload = () => {
    const blob = new Blob([editableCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tara_app.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const openInNewTab = () => {
    const blob = new Blob([editableCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-5xl h-[85vh] rounded-2xl flex flex-col shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
            <h2 className="text-lg font-bold text-white tracking-wide">
              तारा HTML App Runner & Code Generator
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {/* View Mode Toggle */}
            <div className="hidden sm:flex items-center bg-slate-800 rounded-lg p-1 border border-slate-700">
              <button
                onClick={() => setViewMode('responsive')}
                className={`px-3 py-1 text-xs rounded-md transition-colors flex items-center gap-1 ${
                  viewMode === 'responsive' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" /> Full
              </button>
              <button
                onClick={() => setViewMode('mobile')}
                className={`px-3 py-1 text-xs rounded-md transition-colors flex items-center gap-1 ${
                  viewMode === 'mobile' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" /> Mobile View
              </button>
            </div>

            {/* Tab switch */}
            <div className="flex items-center bg-slate-800 rounded-lg p-1 border border-slate-700">
              <button
                onClick={() => setActiveTab('preview')}
                className={`px-3 py-1 text-xs rounded-md transition-colors flex items-center gap-1 ${
                  activeTab === 'preview' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Play className="w-3.5 h-3.5" /> Preview
              </button>
              <button
                onClick={() => setActiveTab('code')}
                className={`px-3 py-1 text-xs rounded-md transition-colors flex items-center gap-1 ${
                  activeTab === 'code' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Code className="w-3.5 h-3.5" /> Code
              </button>
            </div>

            <button
              onClick={handleDownload}
              title="Download HTML"
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors border border-slate-700"
            >
              <Download className="w-4 h-4" />
            </button>

            <button
              onClick={openInNewTab}
              title="Open in New Tab"
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors border border-slate-700"
            >
              <ExternalLink className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="p-2 bg-slate-800 hover:bg-rose-600 text-slate-200 rounded-lg transition-colors border border-slate-700 ml-2"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-slate-950 flex items-center justify-center overflow-hidden relative">
          {activeTab === 'preview' ? (
            <div className={`h-full w-full flex items-center justify-center p-2 ${viewMode === 'mobile' ? 'py-6' : ''}`}>
              <div
                className={`bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-700 transition-all ${
                  viewMode === 'mobile' ? 'w-[380px] h-[720px] rounded-3xl border-8 border-slate-800' : 'w-full h-full'
                }`}
              >
                <iframe
                  ref={iframeRef}
                  title="Tara HTML App Preview"
                  className="w-full h-full border-0 bg-white"
                  sandbox="allow-scripts allow-modals allow-forms allow-same-origin"
                />
              </div>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col">
              <div className="flex items-center justify-between bg-slate-900 px-4 py-2 border-b border-slate-800 text-xs text-slate-400">
                <span>HTML / CSS / JS Source Code</span>
                <button
                  onClick={handleRun}
                  className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1 rounded transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Run & Refresh
                </button>
              </div>
              <textarea
                value={editableCode}
                onChange={(e) => {
                  setEditableCode(e.target.value);
                  onUpdateCode(e.target.value);
                }}
                className="w-full flex-1 bg-slate-950 text-emerald-300 font-mono text-sm p-4 resize-none focus:outline-none leading-relaxed"
                spellCheck={false}
              />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>तारा द्वारा निर्मित पूर्ण HTML ऐप (Generated by Tara)</span>
          <span>Next बोलकर नया ऐप बनवाएं या कोड कस्टमाइज़ करें!</span>
        </div>
      </div>
    </div>
  );
};
