import { COLORS, COLORS_LIGHT } from '../../utils/constants';
import { useTheme } from '../../hooks/useTheme';

export default function Chip({ children, active, onClick, variant = 'neon' }) {
  const { dark } = useTheme();
  const colors = dark ? COLORS : COLORS_LIGHT;
  const color = variant === 'blue' ? colors.blue : colors.neon;
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 rounded-full text-sm font-medium border transition-colors"
      style={{
        borderColor: active ? color : colors.border,
        background: active ? `${color}1A` : 'rgba(255,255,255,0.02)',
        color: active ? color : colors.muted,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {children}
    </button>
  );
}
