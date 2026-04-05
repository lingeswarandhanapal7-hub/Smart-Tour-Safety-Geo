import { motion } from 'framer-motion';
import { clsx } from 'clsx';

/**
 * GlassCard - Frosted glass container with optional glow
 */
export function GlassCard({ children, className, glow = false, ...props }) {
  return (
    <div
      className={clsx(
        'glass-card p-6',
        glow && 'glow-pulse',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * GradientBorderCard - Card with animated gradient border
 */
export function GradientBorderCard({ children, className, ...props }) {
  return (
    <div className={clsx('gradient-border', className)} {...props}>
      <div className="glass-card p-6 rounded-[15px]">
        {children}
      </div>
    </div>
  );
}

/**
 * AnimatedButton - Motion-enhanced button
 */
export function AnimatedButton({
  children,
  variant = 'primary',
  className,
  onClick,
  disabled,
  type = 'button',
  ...props
}) {
  const base = 'px-6 py-3 rounded-xl font-semibold text-sm tracking-wide transition-all duration-300 inline-flex items-center gap-2 cursor-pointer disabled:opacity-50';
  const variants = {
    primary: 'btn-primary',
    danger: 'btn-danger',
    accent: 'btn-accent',
    ghost: 'border border-[rgba(56,189,248,0.4)] text-[#38BDF8] hover:bg-[rgba(56,189,248,0.1)]',
    outline: 'border border-[rgba(226,232,240,0.2)] text-[#E2E8F0] hover:border-[#38BDF8] hover:text-[#38BDF8]',
  };

  return (
    <motion.button
      type={type}
      className={clsx(base, variants[variant], className)}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.97 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}

/**
 * GlowBadge - Badge with pulsing glow
 */
export function GlowBadge({ children, color = 'highlight', className }) {
  const colors = {
    highlight: 'bg-[rgba(56,189,248,0.15)] text-[#38BDF8] border border-[rgba(56,189,248,0.3)]',
    accent: 'bg-[rgba(34,197,94,0.15)] text-[#22C55E] border border-[rgba(34,197,94,0.3)]',
    danger: 'bg-[rgba(239,68,68,0.15)] text-[#EF4444] border border-[rgba(239,68,68,0.3)]',
    warning: 'bg-[rgba(245,158,11,0.15)] text-[#F59E0B] border border-[rgba(245,158,11,0.3)]',
  };
  return (
    <span className={clsx('px-3 py-1 rounded-full text-xs font-semibold', colors[color], className)}>
      {children}
    </span>
  );
}

/**
 * PulseIndicator - Animated status dot
 */
export function PulseIndicator({ status = 'safe', size = 'md' }) {
  const colors = {
    safe: '#22C55E',
    danger: '#EF4444',
    warning: '#F59E0B',
    info: '#38BDF8',
  };
  const sizes = { sm: 8, md: 12, lg: 16 };
  const px = sizes[size];
  return (
    <span className="relative inline-flex">
      <span
        className="animate-ping absolute inline-flex rounded-full opacity-75"
        style={{ width: px, height: px, backgroundColor: colors[status] }}
      />
      <span
        className="relative inline-flex rounded-full"
        style={{ width: px, height: px, backgroundColor: colors[status] }}
      />
    </span>
  );
}
