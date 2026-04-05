import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { clsx } from 'clsx';

/**
 * FloatingInputField - Input with floating label and glow on focus
 * Fixed: no double label/placeholder overlap — placeholder is always empty,
 * label stays at top after user types or focuses.
 */
export function FloatingInputField({
  label,
  type = 'text',
  value,
  onChange,
  icon: Icon,
  error,
  className,
  ...props
}) {
  const [focused, setFocused] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPass ? 'text' : 'password') : type;
  const isFloating = focused || (value && value.length > 0);

  return (
    <div className={clsx('relative', className)}>
      <div className="relative pt-4">
        {/* Floating label */}
        <motion.label
          className="absolute pointer-events-none font-medium z-10 origin-left"
          animate={
            isFloating
              ? { top: 0, fontSize: '11px', color: focused ? '#38BDF8' : '#94A3B8', left: Icon ? '48px' : '16px' }
              : { top: '20px', fontSize: '14px', color: '#64748B', left: Icon ? '48px' : '16px' }
          }
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          {label}
        </motion.label>

        {Icon && (
          <div className="absolute left-4 top-1/2 translate-y-[2px] text-[#38BDF8] z-10">
            <Icon size={17} />
          </div>
        )}

        <input
          type={inputType}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder=""
          className={clsx(
            'neon-input px-4 pb-3 pt-5 text-sm w-full rounded-xl',
            Icon && 'pl-12',
            isPassword && 'pr-12',
            error && '!border-[#EF4444]',
            focused && '!border-[#38BDF8]'
          )}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            className="absolute right-4 top-1/2 translate-y-[2px] text-[#64748B] hover:text-[#38BDF8] transition-colors"
            onClick={() => setShowPass(!showPass)}
          >
            {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        )}
      </div>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[#EF4444] text-xs mt-1.5 ml-1"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
