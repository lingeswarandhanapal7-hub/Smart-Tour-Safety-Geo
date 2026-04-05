import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Wifi, ZoomIn, Shield, AlertTriangle, CheckCircle, Info, Clock } from 'lucide-react';
import { GlassCard, GlowBadge, PulseIndicator } from './Cards';

/**
 * MapPreviewCard - Mock real-time geo-fence map
 */
export function MapPreviewCard({ className }) {
  const zones = [
    { x: '30%', y: '40%', label: 'Safe Zone A', color: '#22C55E', size: 80 },
    { x: '65%', y: '55%', label: 'Caution Zone', color: '#F59E0B', size: 60 },
    { x: '45%', y: '70%', label: 'Restricted', color: '#EF4444', size: 50 },
  ];

  return (
    <GlassCard className={className}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <MapPin size={18} className="text-[#38BDF8]" />
          <span className="text-[#E2E8F0] font-semibold text-sm">Live Geo-Fence Map</span>
        </div>
        <div className="flex items-center gap-2">
          <PulseIndicator status="safe" size="sm" />
          <span className="text-[#22C55E] text-xs">Live</span>
          <GlowBadge color="highlight">AI Active</GlowBadge>
        </div>
      </div>

      {/* Map area */}
      <div className="relative w-full h-48 rounded-xl overflow-hidden bg-gradient-to-br from-[#0A1628] to-[#0F2240] border border-[rgba(56,189,248,0.1)]">
        {/* Grid lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          {[10, 20, 30, 40, 50, 60, 70, 80, 90].map(pct => (
            <g key={pct}>
              <line x1={`${pct}%`} y1="0" x2={`${pct}%`} y2="100%" stroke="#38BDF8" strokeWidth="0.5" />
              <line x1="0" y1={`${pct}%`} x2="100%" y2={`${pct}%`} stroke="#38BDF8" strokeWidth="0.5" />
            </g>
          ))}
        </svg>

        {/* Zones */}
        {zones.map((zone, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: zone.x,
              top: zone.y,
              width: zone.size,
              height: zone.size,
              transform: 'translate(-50%, -50%)',
              background: `radial-gradient(circle, ${zone.color}22, ${zone.color}08)`,
              border: `1.5px solid ${zone.color}55`,
            }}
            animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2 + i, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}

        {/* User marker */}
        <motion.div
          className="absolute"
          style={{ left: '48%', top: '45%', transform: 'translate(-50%,-50%)' }}
          animate={{ y: [-2, 2, -2] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="relative">
            <div className="w-5 h-5 rounded-full bg-[#38BDF8] border-2 border-white shadow-lg shadow-[rgba(56,189,248,0.5)] z-10 relative" />
            <motion.div
              className="absolute inset-0 rounded-full bg-[#38BDF8]"
              animate={{ scale: [1, 2.5], opacity: [0.4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>

        {/* Legend */}
        <div className="absolute bottom-2 right-2 flex flex-col gap-1">
          {zones.map((z, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: z.color }} />
              <span className="text-[10px] text-[#94A3B8]">{z.label}</span>
            </div>
          ))}
        </div>

        {/* Top-left info */}
        <div className="absolute top-2 left-2 glass px-2 py-1 rounded-lg">
          <span className="text-[#38BDF8] text-xs font-mono">13.7563° N, 100.5018° E</span>
        </div>
      </div>

      <div className="flex items-center gap-4 mt-3">
        <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
          <Wifi size={12} className="text-[#22C55E]" />
          Signal: Strong
        </div>
        <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
          <ZoomIn size={12} className="text-[#38BDF8]" />
          3 zones active
        </div>
        <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
          <Shield size={12} className="text-[#22C55E]" />
          Protected
        </div>
      </div>
    </GlassCard>
  );
}

/**
 * StatusTimeline - Alert/event log
 */
export function StatusTimeline({ alerts, max = 5 }) {
  const icons = {
    info: Info,
    warning: AlertTriangle,
    success: CheckCircle,
    danger: AlertTriangle,
  };
  const colors = {
    info: '#38BDF8',
    warning: '#F59E0B',
    success: '#22C55E',
    danger: '#EF4444',
  };

  return (
    <div className="space-y-3">
      {alerts.slice(0, max).map((alert, i) => {
        const Icon = icons[alert.type] || Info;
        const color = colors[alert.type] || '#38BDF8';
        return (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className="flex items-start gap-3 p-3 rounded-xl bg-[rgba(30,41,59,0.5)] border border-[rgba(255,255,255,0.05)] hover:border-[rgba(56,189,248,0.2)] transition-all"
          >
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${color}18` }}>
              <Icon size={16} style={{ color }} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[#E2E8F0] text-sm leading-tight">{alert.message}</p>
            </div>
            <div className="flex items-center gap-1.5 text-[#64748B] text-xs flex-shrink-0">
              <Clock size={11} />
              {alert.time}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

/**
 * AlertModal - Full-screen emergency alert
 */
export function AlertModal({ open, onClose, title, message, type = 'danger' }) {
  const colors = { danger: '#EF4444', warning: '#F59E0B', info: '#38BDF8' };
  const color = colors[type];
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ background: 'rgba(2,6,23,0.85)', backdropFilter: 'blur(8px)' }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="glass-card max-w-md w-full p-8 text-center"
            style={{ borderColor: `${color}40` }}
            onClick={(e) => e.stopPropagation()}
          >
            <motion.div
              className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center"
              style={{ background: `${color}18`, border: `2px solid ${color}` }}
              animate={{ boxShadow: [`0 0 0 0 ${color}60`, `0 0 30px 15px ${color}00`] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <AlertTriangle size={36} style={{ color }} />
            </motion.div>
            <h3 className="text-2xl font-bold text-[#E2E8F0] mb-2">{title}</h3>
            <p className="text-[#94A3B8] mb-6">{message}</p>
            <button
              onClick={onClose}
              className="px-8 py-3 rounded-xl font-semibold text-white transition-all"
              style={{ background: color }}
            >
              Acknowledge
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
