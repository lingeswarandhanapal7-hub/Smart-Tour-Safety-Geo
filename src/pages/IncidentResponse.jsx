import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone, MapPin, Radio, AlertTriangle, Clock,
  Shield, Navigation, CheckCircle, Zap
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { GlassCard, GradientBorderCard, AnimatedButton, GlowBadge, PulseIndicator } from '../components/ui/Cards';
import { AlertModal } from '../components/ui/Dashboard';
import { fadeSlideUp, staggerContainer } from '../lib/animations';

const helpCenters = [
  { name: 'Siriraj Hospital', dist: '1.2 km', type: 'Hospital', color: '#22C55E' },
  { name: 'Bangkok Police Station', dist: '0.8 km', type: 'Police', color: '#38BDF8' },
  { name: 'Tourist Police Bureau', dist: '2.1 km', type: 'Tourist Police', color: '#F59E0B' },
  { name: 'Emergency Medical Center', dist: '1.7 km', type: 'Medical', color: '#A78BFA' },
];

const alertLog = [
  { id: 1, msg: 'SOS manually triggered by user', time: '12:03:21 PM', type: 'danger' },
  { id: 2, msg: 'GPS location broadcast to emergency services', time: '12:03:22 PM', type: 'info' },
  { id: 3, msg: 'Nearest help center contacted', time: '12:03:25 PM', type: 'warning' },
  { id: 4, msg: 'Emergency responder dispatched (ETA: 4 min)', time: '12:03:30 PM', type: 'success' },
];

export default function IncidentResponse() {
  const [sosActive, setSosActive] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const [tracking, setTracking] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [liveLog, setLiveLog] = useState([]);
  const { addAlert, setSafetyStatus } = useStore();

  const activateSOS = () => {
    setSosActive(true);
    setTracking(true);
    setSafetyStatus('danger');
    addAlert({ id: Date.now(), type: 'danger', message: '🆘 SOS activated from Incident Response page', time: 'Just now' });
    // Simulate alert log streaming
    alertLog.forEach((entry, i) => {
      setTimeout(() => {
        setLiveLog((prev) => [...prev, entry]);
        if (i === alertLog.length - 1) setShowModal(true);
      }, (i + 1) * 1200);
    });
  };

  const handleSosPress = () => {
    if (sosActive) return;
    setCountdown(3);
  };

  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      setCountdown(null);
      activateSOS();
      return;
    }
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const cancelSOS = () => { setCountdown(null); };
  const resetSOS = () => { setSosActive(false); setTracking(false); setLiveLog([]); setSafetyStatus('safe'); };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div variants={fadeSlideUp} initial="hidden" animate="visible" className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle size={24} className="text-[#EF4444]" />
            <h1 className="text-3xl font-black text-[#E2E8F0]">Incident Response</h1>
            {sosActive && <GlowBadge color="danger">ACTIVE EMERGENCY</GlowBadge>}
          </div>
          <p className="text-[#64748B]">Real-time emergency coordination and live tracking system</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* SOS Center Panel */}
          <motion.div variants={fadeSlideUp} initial="hidden" animate="visible" transition={{ delay: 0.1 }} className="lg:col-span-1">
            <GlassCard className="flex flex-col items-center text-center gap-6">
              <div>
                <div className="text-[#94A3B8] text-xs uppercase tracking-widest mb-4">Emergency Activation</div>

                {/* SOS Button */}
                <AnimatePresence mode="wait">
                  {countdown !== null ? (
                    <motion.div key="countdown" initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} className="flex flex-col items-center gap-4">
                      <div className="w-36 h-36 rounded-full border-4 border-[#EF4444] flex flex-col items-center justify-center" style={{ boxShadow: '0 0 40px rgba(239,68,68,0.5)' }}>
                        <div className="text-5xl font-black text-[#EF4444]">{countdown}</div>
                        <div className="text-[#EF4444] text-xs">seconds</div>
                      </div>
                      <button onClick={cancelSOS} className="px-6 py-2 rounded-xl border border-[rgba(255,255,255,0.2)] text-[#94A3B8] text-sm hover:border-[#38BDF8] hover:text-[#38BDF8] transition-all">
                        Cancel
                      </button>
                    </motion.div>
                  ) : (
                    <motion.button
                      key="sos"
                      onClick={handleSosPress}
                      disabled={sosActive}
                      className="w-36 h-36 rounded-full font-black text-white text-xl border-4 transition-all duration-300"
                      style={{
                        background: sosActive ? 'rgba(239,68,68,0.3)' : 'linear-gradient(135deg, #EF4444, #B91C1C)',
                        borderColor: '#EF4444',
                      }}
                      animate={!sosActive ? { boxShadow: ['0 0 0 0 rgba(239,68,68,0.5)', '0 0 0 20px rgba(239,68,68,0)', '0 0 0 0 rgba(239,68,68,0)'] } : { boxShadow: '0 0 40px rgba(239,68,68,0.3)' }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      whileHover={!sosActive ? { scale: 1.08 } : {}}
                      whileTap={!sosActive ? { scale: 0.95 } : {}}
                    >
                      {sosActive ? '🆘 ACTIVE' : '🆘 SOS'}
                    </motion.button>
                  )}
                </AnimatePresence>

                <p className="text-[#64748B] text-xs mt-4">
                  {sosActive ? 'Emergency services have been alerted' : 'Hold to activate emergency response'}
                </p>
              </div>

              {sosActive && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="w-full space-y-3">
                  <div className="p-3 rounded-xl bg-[rgba(239,68,68,0.1)] border border-[rgba(239,68,68,0.2)]">
                    <div className="flex items-center gap-2 text-[#EF4444] text-sm font-semibold">
                      <Navigation size={14} /> Live Tracking ON
                    </div>
                    <div className="text-[#64748B] text-xs mt-1">Sharing location every 5s</div>
                  </div>
                  <button onClick={resetSOS} className="w-full py-2.5 rounded-xl text-sm text-[#64748B] border border-[rgba(255,255,255,0.08)] hover:text-[#22C55E] hover:border-[rgba(34,197,94,0.3)] transition-all">
                    <CheckCircle size={14} className="inline mr-2" />
                    Mark Resolved
                  </button>
                </motion.div>
              )}

              {/* Status */}
              <div className="flex items-center gap-2">
                <PulseIndicator status={sosActive ? 'danger' : 'safe'} />
                <span className="text-sm" style={{ color: sosActive ? '#EF4444' : '#22C55E' }}>
                  {sosActive ? 'Emergency Active' : 'Monitoring Active'}
                </span>
              </div>
            </GlassCard>
          </motion.div>

          {/* Right panels */}
          <div className="lg:col-span-2 space-y-6">
            {/* Nearby Help Centers */}
            <motion.div variants={fadeSlideUp} initial="hidden" animate="visible" transition={{ delay: 0.15 }}>
              <GlassCard>
                <h3 className="text-[#E2E8F0] font-bold mb-4 flex items-center gap-2">
                  <MapPin size={18} className="text-[#22C55E]" /> Nearby Help Centers
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {helpCenters.map((c, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.02, y: -2 }}
                      className="p-4 rounded-xl border cursor-pointer transition-all duration-200"
                      style={{ background: `${c.color}08`, borderColor: `${c.color}25` }}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-[#E2E8F0] font-semibold text-sm">{c.name}</div>
                          <div className="text-xs mt-0.5" style={{ color: c.color }}>{c.type}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-[#E2E8F0] font-bold text-sm">{c.dist}</div>
                          <div className="text-[#64748B] text-xs">away</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>

            {/* Live Alert Log */}
            <motion.div variants={fadeSlideUp} initial="hidden" animate="visible" transition={{ delay: 0.2 }}>
              <GlassCard>
                <h3 className="text-[#E2E8F0] font-bold mb-4 flex items-center gap-2">
                  <Radio size={18} className="text-[#38BDF8]" />
                  Incident Log
                  {tracking && <PulseIndicator status="danger" size="sm" />}
                </h3>
                {liveLog.length === 0 ? (
                  <div className="text-center py-8 text-[#64748B] text-sm">
                    <Shield size={32} className="mx-auto mb-2 opacity-30" />
                    No active incidents. Monitoring is active.
                  </div>
                ) : (
                  <div className="space-y-2">
                    <AnimatePresence>
                      {liveLog.map((entry) => {
                        const colors = { danger: '#EF4444', info: '#38BDF8', warning: '#F59E0B', success: '#22C55E' };
                        const color = colors[entry.type];
                        return (
                          <motion.div
                            key={entry.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-3 p-3 rounded-xl bg-[rgba(30,41,59,0.5)] border border-[rgba(255,255,255,0.05)]"
                          >
                            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                            <span className="text-[#E2E8F0] text-sm flex-1">{entry.msg}</span>
                            <span className="text-[#64748B] text-xs flex-shrink-0 flex items-center gap-1">
                              <Clock size={11} /> {entry.time}
                            </span>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                )}
                {tracking && (
                  <div className="mt-4 p-3 rounded-xl bg-[rgba(239,68,68,0.08)] border border-[rgba(239,68,68,0.2)]">
                    <div className="flex items-center gap-2 text-sm">
                      <Zap size={14} className="text-[#EF4444]" />
                      <span className="text-[#EF4444] font-semibold">Emergency Responder ETA: 4 minutes</span>
                    </div>
                  </div>
                )}
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </div>

      <AlertModal
        open={showModal}
        onClose={() => setShowModal(false)}
        title="Help Is Coming!"
        message="Emergency responders have been dispatched. ETA: 4 minutes. Stay on the line."
        type="info"
      />
    </div>
  );
}
