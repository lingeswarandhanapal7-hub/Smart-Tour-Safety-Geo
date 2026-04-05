import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Mail, Lock, Upload, MapPin, CheckCircle,
  ChevronRight, ChevronLeft, Shield, Fingerprint
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { GlassCard, GradientBorderCard, AnimatedButton, GlowBadge } from '../components/ui/Cards';
import { FloatingInputField } from '../components/ui/FloatingInput';
import { fadeSlideUp, scalePop } from '../lib/animations';

const STEPS = ['Account Info', 'Security', 'Identity & Location'];

function PasswordStrengthMeter({ password }) {
  const getStrength = () => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  };
  const strength = getStrength();
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  const colors = ['', '#EF4444', '#F59E0B', '#38BDF8', '#22C55E'];
  if (!password) return null;
  return (
    <div className="mt-2">
      <div className="flex gap-1.5 mb-1">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-1.5 flex-1 rounded-full transition-all duration-300"
            style={{ backgroundColor: i <= strength ? colors[strength] : 'rgba(255,255,255,0.1)' }}
          />
        ))}
      </div>
      <span className="text-xs font-medium" style={{ color: colors[strength] }}>
        {labels[strength]}
      </span>
    </div>
  );
}

export default function Register() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirm: '',
    idUploaded: false, locationEnabled: false,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const login = useStore((s) => s.login);
  const navigate = useNavigate();

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (step === 0) {
      if (!form.name) errs.name = 'Full name is required';
      if (!form.email) errs.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email';
    }
    if (step === 1) {
      if (!form.password) errs.password = 'Password is required';
      else if (form.password.length < 8) errs.password = 'Minimum 8 characters';
      if (form.password !== form.confirm) errs.confirm = 'Passwords do not match';
    }
    return errs;
  };

  const handleNext = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    if (step < 2) setStep(step + 1);
    else handleSubmit();
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    login({ name: form.name, email: form.email });
    navigate('/dashboard');
  };

  const slideDir = { hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -50 } };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-24">
      <div className="w-full max-w-lg">
        <motion.div variants={fadeSlideUp} initial="hidden" animate="visible" className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#38BDF8] to-[#0284C7] flex items-center justify-center mx-auto mb-4 glow-pulse">
            <Shield size={28} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-[#E2E8F0]">Create Your Account</h1>
          <p className="text-[#64748B] mt-1 text-sm">Blockchain-secured digital identity</p>
        </motion.div>

        {/* Step indicator */}
        <motion.div variants={fadeSlideUp} initial="hidden" animate="visible" transition={{ delay: 0.1 }} className="mb-8">
          <div className="flex items-center gap-3">
            {STEPS.map((label, i) => (
              <div key={i} className="flex items-center gap-3 flex-1">
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <motion.div
                    className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all duration-300"
                    animate={
                      i < step
                        ? { backgroundColor: '#22C55E', borderColor: '#22C55E', color: '#fff' }
                        : i === step
                        ? { backgroundColor: 'rgba(56,189,248,0.15)', borderColor: '#38BDF8', color: '#38BDF8' }
                        : { backgroundColor: 'transparent', borderColor: 'rgba(255,255,255,0.15)', color: '#64748B' }
                    }
                  >
                    {i < step ? <CheckCircle size={18} /> : i + 1}
                  </motion.div>
                  <span className={`text-xs text-center leading-tight hidden sm:block ${i === step ? 'text-[#38BDF8]' : i < step ? 'text-[#22C55E]' : 'text-[#64748B]'}`}>
                    {label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="flex-1 h-px transition-all duration-500" style={{ backgroundColor: i < step ? '#22C55E' : 'rgba(255,255,255,0.1)' }} />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <GlassCard>
          <AnimatePresence mode="wait">
            {/* Step 0: Account Info */}
            {step === 0 && (
              <motion.div key="step0" variants={slideDir} initial="hidden" animate="visible" exit="exit" className="space-y-5">
                <h2 className="text-lg font-bold text-[#E2E8F0] mb-2">Personal Information</h2>
                <FloatingInputField label="Full Name" value={form.name} onChange={update('name')} icon={User} error={errors.name} />
                <FloatingInputField label="Email Address" type="email" value={form.email} onChange={update('email')} icon={Mail} error={errors.email} />
              </motion.div>
            )}

            {/* Step 1: Security */}
            {step === 1 && (
              <motion.div key="step1" variants={slideDir} initial="hidden" animate="visible" exit="exit" className="space-y-5">
                <h2 className="text-lg font-bold text-[#E2E8F0] mb-2">Create Password</h2>
                <div>
                  <FloatingInputField label="Password" type="password" value={form.password} onChange={update('password')} icon={Lock} error={errors.password} />
                  <PasswordStrengthMeter password={form.password} />
                </div>
                <FloatingInputField label="Confirm Password" type="password" value={form.confirm} onChange={update('confirm')} icon={Lock} error={errors.confirm} />
              </motion.div>
            )}

            {/* Step 2: Identity & Location */}
            {step === 2 && (
              <motion.div key="step2" variants={slideDir} initial="hidden" animate="visible" exit="exit" className="space-y-5">
                <h2 className="text-lg font-bold text-[#E2E8F0] mb-2">Blockchain Identity Verification</h2>

                {/* ID Upload */}
                <motion.div
                  onClick={() => setForm((f) => ({ ...f, idUploaded: !f.idUploaded }))}
                  className="border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-300"
                  style={{
                    borderColor: form.idUploaded ? '#22C55E' : 'rgba(56,189,248,0.3)',
                    background: form.idUploaded ? 'rgba(34,197,94,0.05)' : 'rgba(56,189,248,0.03)',
                  }}
                  animate={!form.idUploaded ? { boxShadow: ['0 0 0 0 rgba(56,189,248,0.2)', '0 0 15px 5px rgba(56,189,248,0)', '0 0 0 0 rgba(56,189,248,0.2)'] } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {form.idUploaded ? (
                    <div className="flex flex-col items-center gap-2">
                      <CheckCircle size={32} className="text-[#22C55E]" />
                      <span className="text-[#22C55E] font-semibold text-sm">Identity Document Uploaded</span>
                      <GlowBadge color="accent">Blockchain Hashing...</GlowBadge>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <Upload size={32} className="text-[#38BDF8]" />
                      <span className="text-[#E2E8F0] font-semibold text-sm">Upload Identity Document</span>
                      <span className="text-[#64748B] text-xs">Passport, ID Card, or Driver's License</span>
                      <span className="text-[#38BDF8] text-xs">Click to simulate upload</span>
                    </div>
                  )}
                </motion.div>

                <GradientBorderCard>
                  <div className="flex items-center gap-3">
                    <Fingerprint size={24} className="text-[#38BDF8] flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-[#E2E8F0] font-semibold text-sm">Blockchain Identity</div>
                      <div className="text-[#64748B] text-xs mt-0.5">Your ID will be hashed and stored immutably on-chain</div>
                    </div>
                    <GlowBadge color="highlight">Secure</GlowBadge>
                  </div>
                </GradientBorderCard>

                {/* Location toggle */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-[rgba(30,41,59,0.5)] border border-[rgba(255,255,255,0.06)]">
                  <div className="flex items-center gap-3">
                    <MapPin size={20} className="text-[#22C55E]" />
                    <div>
                      <div className="text-[#E2E8F0] font-semibold text-sm">Allow Location Access</div>
                      <div className="text-[#64748B] text-xs">Required for geo-fence protection</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, locationEnabled: !f.locationEnabled }))}
                    className="relative w-12 h-6 rounded-full transition-all duration-300 focus:outline-none"
                    style={{ background: form.locationEnabled ? '#22C55E' : 'rgba(255,255,255,0.15)' }}
                  >
                    <motion.div
                      className="absolute top-1 w-4 h-4 bg-white rounded-full shadow"
                      animate={{ left: form.locationEnabled ? 26 : 4 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex gap-3 mt-8">
            {step > 0 && (
              <AnimatedButton variant="outline" onClick={() => setStep(step - 1)} className="px-5 py-3">
                <ChevronLeft size={18} /> Back
              </AnimatedButton>
            )}
            <AnimatedButton
              variant="primary"
              onClick={handleNext}
              disabled={loading}
              className="flex-1 justify-center py-3.5"
            >
              {loading ? (
                <motion.div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} />
              ) : step === 2 ? (
                <><Shield size={18} /> Create Secured Account</>
              ) : (
                <>Continue <ChevronRight size={18} /></>
              )}
            </AnimatedButton>
          </div>

          <p className="text-center text-[#64748B] text-sm mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-[#38BDF8] hover:underline font-medium">Sign in</Link>
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
