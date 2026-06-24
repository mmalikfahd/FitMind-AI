import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';

export default function GhostButton({ children, onClick, className = '', icon: Icon }) {
  const { dark } = useTheme();
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold border ${className}`}
      style={{
        color: dark ? '#E8F4EF' : '#1a1a1a',
        borderColor: dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)',
        background: dark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
        fontFamily: "'Space Grotesk', sans-serif",
      }}
    >
      {children}
      {Icon && <Icon size={18} />}
    </motion.button>
  );
}
