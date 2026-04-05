import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Shield, AlertTriangle, Bell, Map, Activity,
  Phone, Users, TrendingUp, Zap
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { GlassCard, GradientBorderCard, AnimatedButton, GlowBadge, PulseIndicator } from '../components/ui/Cards';
import { MapPreviewCard, StatusTimeline, AlertModal } from '../components/ui/Dashboard';
import { useNavigate } from 'react-router-dom';
import { fadeSlideUp, staggerContainer, scalePop } from '../lib/animations';

export default function Dashboard() {
  const { user, safetyStatus, alerts, setSafetyStatus, addAlert } = useStore();
  const [showAlert, setShowAlert] = useState(false);
  const navigate = useNavigate();

  const handleSOS = () => {
    setSafetyStatus('danger');
    addAlert({ id: Date.now(), type: 'danger', message: '🚨 SOS triggered! Emergency services notified.', time: 'Just now' });
    setShowAlert(true);
  };

  const statusConfig = {
    safe: { color: '#22C55E', label: 'SAFE', bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.3)' },
    warning: { color: '#F59E0B', label: 'CAUTION', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)' },
    danger: { color: '#EF4444', label: 'DANGER', bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.3)' },
  };
  const sc = statusConfig[safetyStatus];

  const stats = [
    { icon: Activity, label: 'Zones Monitored', value: '3', color: '#38BDF8' },
    { icon: Bell, label: 'Alerts Today', value: `${alerts.length}`, color: '#F59E0B' },
    { icon: Users, label: 'Nearby Tourists', value: '12', color: '#22C55E' },
    { icon: TrendingUp, label: 'Safety Score', value: '94%', color: '#A78BFA' },
  ];

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Welcome header */}
        <motion.div variants={fadeSlideUp} initial="hidden" animate="visible" className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black text-[#E2E8F0]">
                Welcome back, <span className="text-[#38BDF8]">{user?.name || 'Traveler'}</span> 👋
              </h1>
              <p className="text-[#64748B] mt-1 text-sm flex items-center gap-2">
                <PulseIndicator status="safe" size="sm" />
                AI monitoring active · Last sync 2s ago
              </p>
            </div>
            <div className="flex gap-3">
              <AnimatedButton variant="ghost" onClick={() => navigate('/incidents')} className="text-sm">
                <Map size={16} /> View Map
              </AnimatedButton>
              <motion.button
                onClick={handleSOS}
                className="btn-danger px-6 py-2.5 rounded-xl text-sm danger-pulse flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone size={16} /> SOS Emergency
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
        >
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <motion.div key={s.label} variants={fadeSlideUp}>
                <GlassCard className="flex items-center gap-4 p-5">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${s.color}15`, border: `1px solid ${s.color}30` }}>
                    <Icon size={20} style={{ color: s.color }} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#E2E8F0]">{s.value}</div>
                    <div className="text-[#64748B] text-xs">{s.label}</div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map - 2 cols */}
          <motion.div variants={fadeSlideUp} initial="hidden" animate="visible" transition={{ delay: 0.1 }} className="lg:col-span-2">
            <MapPreviewCard className="h-full" />
          </motion.div>

          {/* Safety Status */}
          <motion.div variants={fadeSlideUp} initial="hidden" animate="visible" transition={{ delay: 0.15 }}>
            <GlassCard className="h-full flex flex-col items-center justify-center text-center gap-6">
              <div>
                <div className="text-[#94A3B8] text-sm uppercase tracking-widest mb-2">Current Status</div>
                <motion.div
                  className="w-32 h-32 rounded-full flex items-center justify-center mx-auto"
                  style={{ background: sc.bg, border: `2px solid ${sc.border}` }}
                  animate={{ boxShadow: [`0 0 0 0 ${sc.color}40`, `0 0 30px 15px ${sc.color}00`] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div>
                    <Shield size={40} style={{ color: sc.color }} className="mx-auto mb-1" />
                    <div className="text-sm font-black tracking-widest" style={{ color: sc.color }}>{sc.label}</div>
                  </div>
                </motion.div>
              </div>

              <div className="w-full space-y-2">
                {['safe', 'warning', 'danger'].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSafetyStatus(s)}
                    className="w-full py-2 rounded-xl text-sm font-medium transition-all duration-200 capitalize"
                    style={safetyStatus === s
                      ? { background: statusConfig[s].bg, color: statusConfig[s].color, border: `1px solid ${statusConfig[s].border}` }
                      : { background: 'transparent', color: '#64748B', border: '1px solid rgba(255,255,255,0.06)' }
                    }
                  >
                    Set {s}
                  </button>
                ))}
              </div>

              <GlowBadge color="highlight">
                <Zap size={12} className="inline mr-1" />
                AI Confidence 98.3%
              </GlowBadge>
            </GlassCard>
          </motion.div>

          {/* Recent Alerts */}
          <motion.div variants={fadeSlideUp} initial="hidden" animate="visible" transition={{ delay: 0.2 }} className="lg:col-span-2">
            <GlassCard>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-[#E2E8F0] font-bold flex items-center gap-2">
                  <Bell size={18} className="text-[#38BDF8]" /> Recent Alerts
                </h3>
                <GlowBadge color="highlight">{alerts.length} Total</GlowBadge>
              </div>
              <StatusTimeline alerts={alerts} />
            </GlassCard>
          </motion.div>

          {/* Emergency Quick Actions */}
          <motion.div variants={fadeSlideUp} initial="hidden" animate="visible" transition={{ delay: 0.25 }}>
            <GlassCard>
              <h3 className="text-[#E2E8F0] font-bold mb-4 flex items-center gap-2">
                <AlertTriangle size={18} className="text-[#EF4444]" /> Emergency Actions
              </h3>
              <div className="space-y-3">
                <motion.button
                  onClick={handleSOS}
                  className="w-full py-4 rounded-2xl font-black text-white text-lg danger-pulse"
                  style={{ background: 'linear-gradient(135deg, #EF4444, #B91C1C)' }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  🆘 SEND SOS
                </motion.button>
                <AnimatedButton variant="ghost" className="w-full justify-center py-3" onClick={() => navigate('/incidents')}>
                  <Phone size={16} /> Call Emergency Services
                </AnimatedButton>
                <AnimatedButton variant="outline" className="w-full justify-center py-3" onClick={() => navigate('/incidents')}>
                  <Map size={16} /> Find Nearest Help Center
                </AnimatedButton>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>

      <AlertModal
        open={showAlert}
        onClose={() => setShowAlert(false)}
        title="SOS Alert Sent!"
        message="Emergency services have been notified. Your location has been shared. Help is on the way."
        type="danger"
      />
    </div>
  );
}
