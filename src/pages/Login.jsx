import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Shield, Globe, Code2, ArrowRight } from 'lucide-react';
import { useStore } from '../store/useStore';
import { GlassCard, AnimatedButton } from '../components/ui/Cards';
import { FloatingInputField } from '../components/ui/FloatingInput';
import { ParticlePulseFlow } from '../components/ui/Backgrounds';
import { scalePop, slideInLeft, slideInRight } from '../lib/animations';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const login = useStore((s) => s.login);
  const navigate = useNavigate();

  const validate = () => {
    const errs = {};
    if (!email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'Invalid email address';
    if (!password) errs.password = 'Password is required';
    else if (password.length < 6) errs.password = 'Minimum 6 characters';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    login({ email, name: email.split('@')[0] });
    setLoading(false);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex pt-16">
      {/* Left panel - animated background */}
      <motion.div
        variants={slideInLeft}
        initial="hidden"
        animate="visible"
        className="hidden lg:flex lg:w-1/2 relative items-center justify-center overflow-hidden"
      >
        <ParticlePulseFlow />
        <div className="relative z-10 text-center px-12">
          <motion.div
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="float-anim"
          >
            <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-[#38BDF8] to-[#0284C7] flex items-center justify-center mx-auto mb-8 glow-pulse shadow-2xl">
              <Shield size={56} className="text-white" />
            </div>
          </motion.div>
          <h2 className="text-4xl font-black text-[#E2E8F0] mb-4 neon-text">Welcome Back</h2>
          <p className="text-[#94A3B8] text-lg leading-relaxed">
            Your AI-powered safety guardian is waiting.<br />
            Secure login with blockchain identity.
          </p>
          <div className="mt-10 flex flex-col gap-3">
            {[
              { label: 'AI Geo-Fence Active', color: '#22C55E' },
              { label: 'Blockchain Verified', color: '#38BDF8' },
              { label: 'End-to-End Encrypted', color: '#F59E0B' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2 justify-center">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-[#94A3B8] text-sm">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Right panel - login form */}
      <motion.div
        variants={slideInRight}
        initial="hidden"
        animate="visible"
        className="flex-1 flex items-center justify-center px-6 py-12 relative"
      >
        <div className="w-full max-w-md">
          <motion.div variants={scalePop} initial="hidden" animate="visible" transition={{ delay: 0.2 }}>
            <GlassCard>
              {/* Header */}
              <div className="text-center mb-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#38BDF8] to-[#0284C7] flex items-center justify-center mx-auto mb-4 glow-pulse">
                  <Shield size={28} className="text-white" />
                </div>
                <h1 className="text-2xl font-bold text-[#E2E8F0]">Sign in to SafeTrack</h1>
                <p className="text-[#64748B] text-sm mt-1">Secure your journey with AI protection</p>
              </div>

              {/* Social logins */}
              <div className="flex gap-3 mb-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[rgba(255,255,255,0.1)] text-[#94A3B8] text-sm hover:border-[rgba(56,189,248,0.3)] hover:text-[#38BDF8] transition-all"
                >
                  <Globe size={17} /> Google
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[rgba(255,255,255,0.1)] text-[#94A3B8] text-sm hover:border-[rgba(56,189,248,0.3)] hover:text-[#38BDF8] transition-all"
                >
                  <Code2 size={17} /> GitHub
                </motion.button>
              </div>

              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[rgba(255,255,255,0.08)]" />
                </div>
                <div className="relative flex justify-center text-xs text-[#64748B] uppercase tracking-wider">
                  <span className="bg-[rgba(15,23,42,0.7)] px-3">or sign in with email</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <FloatingInputField
                  label="Email address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  icon={Mail}
                  error={errors.email}
                />
                <FloatingInputField
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  icon={Lock}
                  error={errors.password}
                />

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="w-4 h-4 rounded accent-[#38BDF8]"
                    />
                    <span className="text-[#94A3B8] text-sm">Remember me</span>
                  </label>
                  <a href="#" className="text-[#38BDF8] text-sm hover:underline">Forgot password?</a>
                </div>

                <AnimatedButton
                  type="submit"
                  variant="primary"
                  className="w-full justify-center py-3.5 text-base rounded-xl"
                  disabled={loading}
                >
                  {loading ? (
                    <motion.div
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    />
                  ) : (
                    <>Sign In <ArrowRight size={18} /></>
                  )}
                </AnimatedButton>
              </form>

              <p className="text-center text-[#64748B] text-sm mt-6">
                Don't have an account?{' '}
                <Link to="/register" className="text-[#38BDF8] hover:underline font-medium">
                  Create one for free
                </Link>
              </p>
            </GlassCard>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
