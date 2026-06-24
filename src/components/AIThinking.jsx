import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bot } from 'lucide-react';
import { COLORS, COLORS_LIGHT } from '../utils/constants';
import { useTheme } from '../hooks/useTheme';

export default function AIThinking({ lines, onDone }) {
  const [idx, setIdx] = useState(0);
  const { dark } = useTheme();
  const colors = dark ? COLORS : COLORS_LIGHT;

  useEffect(() => {
    if (idx >= lines.length) {
      const t = setTimeout(onDone, 450);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setIdx((i) => i + 1), 520);
    return () => clearTimeout(t);
  }, [idx, lines.length, onDone]);

  return (
    <div className="flex flex-col items-center justify-center py-16 gap-6">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2.4, ease: 'linear' }}
        className="relative w-20 h-20 flex items-center justify-center rounded-full"
        style={{
          background: `conic-gradient(${colors.neon}, ${colors.blue}, transparent, ${colors.neon})`,
        }}
      >
        <div
          className="absolute inset-1.5 rounded-full flex items-center justify-center"
          style={{ background: colors.bg }}
        >
          <Bot size={28} style={{ color: colors.neon }} />
        </div>
      </motion.div>
      <div className="text-center space-y-2 max-w-sm">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: i <= idx ? 1 : 0.15 }}
            className="text-sm"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              color: i === idx ? colors.neon : colors.muted,
            }}
          >
            {i < idx ? '\u2713 ' : i === idx ? '\u203A ' : '  '}{line}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
