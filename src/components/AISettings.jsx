import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, CheckCircle2, Key } from 'lucide-react';
import GlassCard from './ui/GlassCard';
import PrimaryButton from './ui/PrimaryButton';
import GhostButton from './ui/GhostButton';
import { useTheme } from '../hooks/useTheme';
import { COLORS, COLORS_LIGHT } from '../utils/constants';
import { setApiKey, hasApiKey } from '../services/aiService';

export default function AISettings({ open, onClose }) {
  const [key, setKey] = useState(() => {
    try { return localStorage.getItem('fitmind-ai-key') || ''; } catch { return ''; }
  });
  const [saved, setSaved] = useState(false);
  const { dark } = useTheme();
  const colors = dark ? COLORS : COLORS_LIGHT;

  const handleSave = () => {
    setApiKey(key);
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1200);
  };

  const handleClear = () => {
    setKey('');
    setApiKey('');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <GlassCard className="p-5 sm:p-8 w-full max-w-md mx-2 sm:mx-0">
              <div className="flex items-center justify-between mb-5 sm:mb-6">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center"
                    style={{ background: 'rgba(57,255,20,0.12)' }}
                  >
                    <Bot size={16} className="sm:w-[20px]" style={{ color: colors.neon }} />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif", color: colors.text }}>
                      AI Settings
                    </h3>
                    <p className="text-[10px] sm:text-xs" style={{ color: colors.muted }}>Connect to OpenAI</p>
                  </div>
                </div>
                <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/5">
                  <X size={16} className="sm:w-[18px]" style={{ color: colors.muted }} />
                </button>
              </div>

              <div className="mb-4 sm:mb-5">
                <label className="block text-[10px] sm:text-xs font-medium mb-1 sm:mb-1.5" style={{ color: colors.muted }}>
                  OpenAI API Key
                </label>
                <div className="flex gap-2">
                  <input
                    type="password"
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                    placeholder="sk-..."
                    className="fm-input flex-1 text-sm"
                  />
                </div>
                <p className="text-[9px] sm:text-[10px] mt-1.5 sm:mt-2" style={{ color: colors.muted }}>
                  Your key is stored locally. Uses gpt-4o-mini (~$0.15/1M tokens).
                </p>
              </div>

              <div className="mb-4 sm:mb-5 p-3 sm:p-4 rounded-xl" style={{ background: 'rgba(0,163,255,0.08)', border: `1px solid rgba(0,163,255,0.2)` }}>
                <p className="text-[11px] sm:text-xs font-medium" style={{ color: colors.blue }}>&#x1F6A7; No API key? No problem.</p>
                <p className="text-[10px] sm:text-xs mt-1" style={{ color: colors.muted }}>
                  Works with simulated AI by default. Add a key for real AI-generated workouts, meals, and coaching.
                </p>
              </div>

              <div className="flex gap-3">
                {key && (
                  <GhostButton onClick={handleClear} className="flex-1">Clear Key</GhostButton>
                )}
                <PrimaryButton onClick={handleSave} className="flex-1" icon={saved ? CheckCircle2 : Key}>
                  {saved ? 'Saved!' : 'Save Key'}
                </PrimaryButton>
              </div>

              {hasApiKey() && (
                <div className="mt-4 flex items-center gap-2 text-xs" style={{ color: colors.neon }}>
                  <CheckCircle2 size={14} />
                  AI is active
                </div>
              )}
            </GlassCard>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
