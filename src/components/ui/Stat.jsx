import { useTheme } from '../../hooks/useTheme';
import { COLORS, COLORS_LIGHT } from '../../utils/constants';

export default function Stat({ icon: Icon, label, value, color: propColor }) {
  const { dark } = useTheme();
  const colors = dark ? COLORS : COLORS_LIGHT;
  const color = propColor || colors.text;
  return (
    <div className="flex items-center gap-2">
      <Icon size={16} style={{ color }} />
      <div>
        <div className="text-xs" style={{ color: colors.muted }}>{label}</div>
        <div className="text-sm font-semibold" style={{ color, fontFamily: "'JetBrains Mono', monospace" }}>{value}</div>
      </div>
    </div>
  );
}
