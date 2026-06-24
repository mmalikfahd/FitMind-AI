import { useTheme } from '../../hooks/useTheme';
import { COLORS, COLORS_LIGHT } from '../../utils/constants';

export default function SectionLabel({ children }) {
  const { dark } = useTheme();
  const colors = dark ? COLORS : COLORS_LIGHT;
  return (
    <div
      className="text-xs font-medium uppercase tracking-[0.18em] mb-2"
      style={{ color: colors.muted, fontFamily: "'Inter', sans-serif" }}
    >
      {children}
    </div>
  );
}
