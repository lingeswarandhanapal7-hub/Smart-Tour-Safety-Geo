import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Shield, Zap, Globe, AlertTriangle, ChevronRight, Star,
  Fingerprint, MapPin, Radio, Lock
} from 'lucide-react';
import { GlassCard, GradientBorderCard, AnimatedButton, GlowBadge } from '../components/ui/Cards';
import { fadeSlideUp, staggerContainer, hoverLift, scalePop } from '../lib/animations';

const features = [
  {
    icon: MapPin,
    title: 'AI Geo-Fencing',
    desc: 'Real-time boundary monitoring powered by machine learning. Get instant alerts when entering unsafe territories.',
    color: '#38BDF8',
  },
  {
    icon: AlertTriangle,
    title: 'Emergency Response',
    desc: 'One-tap SOS with automatic dispatch to local emergency services and nearby help centers.',
    color: '#EF4444',
  },
  {
    icon: Fingerprint,
    title: 'Blockchain Identity',
    desc: 'Immutable digital identity verification on-chain. Your credentials, secure and tamper-proof.',
    color: '#22C55E',
  },
  {
    icon: Radio,
    title: 'Real-time Alerts',
    desc: 'AI-powered incident prediction sends alerts before danger materializes — proactive, not reactive.',
    color: '#F59E0B',
  },
];

const steps = [
  { num: '01', title: 'Register & Verify', desc: 'Create your account and verify your identity securely on the blockchain.' },
  { num: '02', title: 'Enable Location', desc: 'Grant location permission for real-time AI geo-fencing protection.' },
  { num: '03', title: 'Travel Safely', desc: 'Explore the world with 24/7 AI monitoring and instant emergency response.' },
];

const testimonials = [
  { name: 'Sarah K.', country: 'Thailand', text: 'SafeTrack AI alerted me to a high-risk area before I entered. It literally saved my trip.', rating: 5 },
  { name: 'Marco L.', country: 'Italy', text: 'The blockchain ID verification is seamless. Never worry about identity fraud again abroad.', rating: 5 },
  { name: 'Priya M.', country: 'India', text: 'The emergency response system connected me to local help within seconds. Incredible.', rating: 5 },
];

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 pt-20 pb-16 relative overflow-hidden">
        {/* Radial glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[rgba(56,189,248,0.05)] blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[rgba(34,197,94,0.04)] blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            variants={fadeSlideUp}
            initial="hidden"
            animate="visible"
            className="mb-6"
          >
            <GlowBadge color="highlight" className="text-sm px-4 py-2">
              <Zap size={13} className="inline mr-1.5" />
              AI-Powered Tourist Safety Platform
            </GlowBadge>
          </motion.div>

          <motion.h1
            variants={fadeSlideUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-black text-[#E2E8F0] mb-6 leading-tight"
          >
            Your Safety,{' '}
            <span
              className="bg-gradient-to-r from-[#38BDF8] via-[#22C55E] to-[#38BDF8] bg-clip-text text-transparent wave-bg"
              style={{ backgroundSize: '200%' }}
            >
              Anywhere
            </span>{' '}
            in the World
          </motion.h1>

          <motion.p
            variants={fadeSlideUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="text-xl text-[#94A3B8] mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Harness the power of <span className="text-[#38BDF8] font-semibold">AI geo-fencing</span> and{' '}
            <span className="text-[#22C55E] font-semibold">blockchain identity</span> to travel with
            confidence and real-time protection.
          </motion.p>


          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link to="/register">
              <AnimatedButton variant="primary" className="text-base px-8 py-4 rounded-2xl glow-pulse">
                Get Protected Now <ChevronRight size={18} />
              </AnimatedButton>
            </Link>
            <Link to="/login">
              <AnimatedButton variant="ghost" className="text-base px-8 py-4 rounded-2xl">
                <Lock size={17} /> Sign In
              </AnimatedButton>
            </Link>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-3 gap-6 max-w-lg mx-auto"
          >
            {[
              { val: '50K+', label: 'Protected Tourists' },
              { val: '99.9%', label: 'Uptime SLA' },
              { val: '< 3s', label: 'Emergency Response' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-black text-[#38BDF8]">{stat.val}</div>
                <div className="text-xs text-[#64748B] mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>


      {/* Features Section */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={fadeSlideUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <GlowBadge color="accent" className="mb-4 inline-block">Core Features</GlowBadge>
            <h2 className="text-4xl font-bold text-[#E2E8F0] mb-4">
              Everything You Need to{' '}
              <span className="text-[#38BDF8]">Stay Safe</span>
            </h2>
            <p className="text-[#94A3B8] max-w-xl mx-auto">
              A complete safety ecosystem built for the modern traveler.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <motion.div key={f.title} variants={fadeSlideUp} whileHover="hover" animate="rest" initial="rest">
                  <motion.div variants={hoverLift} className="h-full">
                    <GlassCard className="h-full flex flex-col gap-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ background: `${f.color}18`, border: `1px solid ${f.color}30` }}
                      >
                        <Icon size={22} style={{ color: f.color }} />
                      </div>
                      <h3 className="text-[#E2E8F0] font-bold text-lg">{f.title}</h3>
                      <p className="text-[#64748B] text-sm leading-relaxed flex-1">{f.desc}</p>
                      <div className="flex items-center gap-1.5" style={{ color: f.color }}>
                        <span className="text-sm font-medium">Learn more</span>
                        <ChevronRight size={14} />
                      </div>
                    </GlassCard>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(56,189,248,0.02)] to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={fadeSlideUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <GlowBadge color="highlight" className="mb-4 inline-block">How It Works</GlowBadge>
            <h2 className="text-4xl font-bold text-[#E2E8F0]">
              Up & Running in{' '}
              <span className="text-[#22C55E]">3 Simple Steps</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-px bg-gradient-to-r from-transparent via-[rgba(56,189,248,0.4)] to-transparent" />

            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                variants={scalePop}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <GradientBorderCard>
                  <div className="text-5xl font-black text-[rgba(56,189,248,0.15)] mb-3 neon-text">{step.num}</div>
                  <h3 className="text-[#E2E8F0] font-bold text-lg mb-2">{step.title}</h3>
                  <p className="text-[#64748B] text-sm leading-relaxed">{step.desc}</p>
                </GradientBorderCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={fadeSlideUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <GlowBadge color="warning" className="mb-4 inline-block">Testimonials</GlowBadge>
            <h2 className="text-4xl font-bold text-[#E2E8F0]">
              Trusted by Travelers <span className="text-[#F59E0B]">Worldwide</span>
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((t, i) => (
              <motion.div key={i} variants={fadeSlideUp} whileHover="hover" animate="rest" initial="rest">
                <motion.div variants={hoverLift}>
                  <GlassCard className="relative">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} size={14} fill="#F59E0B" className="text-[#F59E0B]" />
                      ))}
                    </div>
                    <p className="text-[#94A3B8] text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#38BDF8] to-[#22C55E] flex items-center justify-center text-white font-bold text-sm">
                        {t.name[0]}
                      </div>
                      <div>
                        <div className="text-[#E2E8F0] font-semibold text-sm">{t.name}</div>
                        <div className="text-[#64748B] text-xs flex items-center gap-1">
                          <Globe size={10} /> {t.country}
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            variants={scalePop}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <GradientBorderCard>
              <div className="py-4">
                <Shield size={48} className="text-[#38BDF8] mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-[#E2E8F0] mb-4">
                  Start Your Protected Journey Today
                </h2>
                <p className="text-[#94A3B8] mb-8">
                  Join thousands of travelers who trust SafeTrack AI for their safety.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/register">
                    <AnimatedButton variant="primary" className="px-8 py-3.5 text-base glow-pulse">
                      Create Free Account <ChevronRight size={18} />
                    </AnimatedButton>
                  </Link>
                  <Link to="/login">
                    <AnimatedButton variant="ghost" className="px-8 py-3.5 text-base">
                      Sign In
                    </AnimatedButton>
                  </Link>
                </div>
              </div>
            </GradientBorderCard>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[rgba(56,189,248,0.12)] py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#38BDF8] to-[#0284C7] flex items-center justify-center">
                <Shield size={16} className="text-white" />
              </div>
              <span className="text-[#E2E8F0] font-bold">SafeTrack AI</span>
            </div>
            <div className="flex gap-6 text-[#64748B] text-sm">
              <a href="#" className="hover:text-[#38BDF8] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#38BDF8] transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-[#38BDF8] transition-colors">Support</a>
              <a href="#" className="hover:text-[#38BDF8] transition-colors">Contact</a>
            </div>
            <div className="text-[#64748B] text-sm">
              © 2026 SafeTrack AI. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
