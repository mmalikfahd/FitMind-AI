import { useTheme } from '../../hooks/useTheme';
import { COLORS, COLORS_LIGHT } from '../../utils/constants';

export default function StatNumber({ value, suffix = '', color: propColor, size = 'text-3xl' }) {
  const { dark } = useTheme();
  const colors = dark ? COLORS : COLORS_LIGHT;
  const color = propColor || colors.text;
  return (
    <span
      className={`${size} font-semibold tabular-nums`}
      style={{ fontFamily: "'JetBrains Mono', monospace", color }}
    >
      {value}
      <span className="text-base ml-1" style={{ color: colors.muted }}>{suffix}</span>
    </span>
  );
}
