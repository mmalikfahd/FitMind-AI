import { useTheme } from '../../hooks/useTheme';

export default function GlassCard({ children, className = '', style = {}, ...props }) {
  const { dark } = useTheme();
  return (
    <div
      className={`rounded-2xl border backdrop-blur-xl ${dark ? '' : 'bg-white/80'} ${className}`}
      style={{
        background: dark ? 'rgba(18,26,24,0.65)' : 'rgba(255,255,255,0.75)',
        borderColor: dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
        boxShadow: dark ? '0 4px 30px rgba(0,0,0,0.3)' : '0 4px 30px rgba(0,0,0,0.06)',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
