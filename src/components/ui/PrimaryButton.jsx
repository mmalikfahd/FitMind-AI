import { motion } from 'framer-motion';

export default function PrimaryButton({ children, onClick, className = '', icon: Icon, type = 'button' }) {
  return (
    <motion.button
      type={type}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold text-[#06120A] ${className}`}
      style={{
        background: 'linear-gradient(135deg, #39FF14, #2bd60f)',
        boxShadow: '0 0 24px rgba(57,255,20,0.25)',
        fontFamily: "'Space Grotesk', sans-serif",
      }}
    >
      {children}
      {Icon && <Icon size={18} />}
    </motion.button>
  );
}
