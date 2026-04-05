import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, AlertTriangle, Shield, Search, Filter,
  Bell, Map, Activity, MoreHorizontal, Eye, Trash2, CheckCircle, XCircle
} from 'lucide-react';
import { GlassCard, GlowBadge, PulseIndicator } from '../components/ui/Cards';
import { MapPreviewCard, StatusTimeline } from '../components/ui/Dashboard';
import { fadeSlideUp, staggerContainer } from '../lib/animations';

const mockUsers = [
  { id: 1, name: 'Alice Johnson', email: 'alice@email.com', country: 'USA', status: 'safe', zone: 'Downtown Bangkok', lastSeen: '2m ago', verified: true },
  { id: 2, name: 'Marco Ricci', email: 'marco@email.com', country: 'Italy', status: 'warning', zone: 'Caution Zone B', lastSeen: '5m ago', verified: true },
  { id: 3, name: 'Yuki Tanaka', email: 'yuki@email.com', country: 'Japan', status: 'safe', zone: 'Tourist Hub A', lastSeen: '1m ago', verified: true },
  { id: 4, name: 'Priya Mehta', email: 'priya@email.com', country: 'India', status: 'danger', zone: 'Restricted Zone', lastSeen: 'Just now', verified: false },
  { id: 5, name: 'Carlos Santos', email: 'carlos@email.com', country: 'Brazil', status: 'safe', zone: 'Beach Zone A', lastSeen: '10m ago', verified: true },
  { id: 6, name: 'Emma Schmidt', email: 'emma@email.com', country: 'Germany', status: 'safe', zone: 'Night Market', lastSeen: '3m ago', verified: true },
];

const mockIncidents = [
  { id: 1, user: 'Priya Mehta', type: 'SOS Activated', location: 'Restricted Zone', severity: 'danger', time: '12:03 PM' },
  { id: 2, user: 'Marco Ricci', type: 'Caution Zone Entry', location: 'Caution Zone B', severity: 'warning', time: '11:58 AM' },
  { id: 3, user: 'Alice Johnson', type: 'Zone Exit Alert', location: 'Downtown Boundary', severity: 'info', time: '11:45 AM' },
];

const statusColors = {
  safe: '#22C55E', warning: '#F59E0B', danger: '#EF4444', info: '#38BDF8'
};

export default function Admin() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [tab, setTab] = useState('users');

  const filtered = mockUsers.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || u.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const adminAlerts = [
    { id: 1, type: 'danger', message: 'User Priya Mehta in restricted zone', time: '1m ago' },
    { id: 2, type: 'warning', message: 'Unusual activity cluster in Zone B', time: '8m ago' },
    { id: 3, type: 'info', message: 'New user registration: Carlos Santos', time: '15m ago' },
  ];

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div variants={fadeSlideUp} initial="hidden" animate="visible" className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Shield size={24} className="text-[#38BDF8]" />
            <h1 className="text-3xl font-black text-[#E2E8F0]">Admin Control Panel</h1>
            <GlowBadge color="highlight">Live</GlowBadge>
          </div>
          <p className="text-[#64748B]">Real-time tourist safety monitoring and incident management</p>
        </motion.div>

        {/* Admin Stats */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
        >
          {[
            { icon: Users, label: 'Active Users', value: mockUsers.length, color: '#38BDF8' },
            { icon: AlertTriangle, label: 'Active Incidents', value: mockIncidents.filter(i => i.severity === 'danger').length, color: '#EF4444' },
            { icon: Shield, label: 'Safe Users', value: mockUsers.filter(u => u.status === 'safe').length, color: '#22C55E' },
            { icon: Activity, label: 'Alerts Today', value: 14, color: '#F59E0B' },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <motion.div key={s.label} variants={fadeSlideUp}>
                <GlassCard className="flex items-center gap-4 p-5">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: `${s.color}15` }}>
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
          <div className="lg:col-span-2">
            {/* Tabs */}
            <GlassCard className="mb-0 p-0 overflow-hidden">
              <div className="flex border-b border-[rgba(255,255,255,0.06)]">
                {['users', 'incidents'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className="flex-1 py-4 text-sm font-semibold capitalize transition-all duration-200"
                    style={tab === t ? { color: '#38BDF8', borderBottom: '2px solid #38BDF8', background: 'rgba(56,189,248,0.05)' } : { color: '#64748B', borderBottom: '2px solid transparent' }}
                  >
                    {t === 'users' ? `Users (${filtered.length})` : `Incidents (${mockIncidents.length})`}
                  </button>
                ))}
              </div>

              {tab === 'users' && (
                <div className="p-5">
                  {/* Search & filter */}
                  <div className="flex flex-col sm:flex-row gap-3 mb-5">
                    <div className="relative flex-1">
                      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
                      <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search users..."
                        className="neon-input pl-9 py-2.5 text-sm"
                      />
                    </div>
                    <div className="flex gap-2">
                      {['all', 'safe', 'warning', 'danger'].map((s) => (
                        <button
                          key={s}
                          onClick={() => setFilterStatus(s)}
                          className="px-3 py-2 rounded-lg text-xs font-medium capitalize transition-all"
                          style={filterStatus === s
                            ? { background: `${statusColors[s] || '#38BDF8'}20`, color: statusColors[s] || '#38BDF8', border: `1px solid ${statusColors[s] || '#38BDF8'}40` }
                            : { background: 'transparent', color: '#64748B', border: '1px solid rgba(255,255,255,0.08)' }
                          }
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Users table */}
                  <div className="space-y-2">
                    <AnimatePresence>
                      {filtered.map((user, i) => (
                        <motion.div
                          key={user.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ delay: i * 0.04 }}
                          className="flex items-center gap-4 p-4 rounded-xl border transition-all hover:border-[rgba(56,189,248,0.2)] cursor-pointer group"
                          style={{ background: 'rgba(30,41,59,0.4)', borderColor: 'rgba(255,255,255,0.06)' }}
                        >
                          {/* Avatar */}
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#38BDF8] to-[#22C55E] flex items-center justify-center font-bold text-white text-sm flex-shrink-0">
                            {user.name[0]}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-[#E2E8F0] font-semibold text-sm">{user.name}</span>
                              {user.verified && <CheckCircle size={13} className="text-[#22C55E]" />}
                            </div>
                            <div className="text-[#64748B] text-xs mt-0.5">{user.email} · {user.country}</div>
                          </div>
                          <div className="hidden sm:block text-xs text-[#64748B]">{user.zone}</div>
                          <div className="flex items-center gap-1.5 flex-shrink-0">
                            <PulseIndicator status={user.status} size="sm" />
                            <span className="text-xs capitalize" style={{ color: statusColors[user.status] }}>{user.status}</span>
                          </div>
                          <div className="text-[#64748B] text-xs flex-shrink-0 hidden lg:block">{user.lastSeen}</div>
                          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[rgba(56,189,248,0.1)] text-[#64748B] hover:text-[#38BDF8] transition-all">
                              <Eye size={15} />
                            </button>
                            <button className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[rgba(239,68,68,0.1)] text-[#64748B] hover:text-[#EF4444] transition-all">
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              )}

              {tab === 'incidents' && (
                <div className="p-5 space-y-3">
                  {mockIncidents.map((inc, i) => (
                    <motion.div
                      key={inc.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-center gap-4 p-4 rounded-xl border hover:border-[rgba(56,189,248,0.2)] transition-all"
                      style={{ background: `${statusColors[inc.severity]}08`, borderColor: `${statusColors[inc.severity]}20` }}
                    >
                      <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: statusColors[inc.severity] }} />
                      <div className="flex-1 min-w-0">
                        <div className="text-[#E2E8F0] font-semibold text-sm">{inc.type}</div>
                        <div className="text-[#64748B] text-xs mt-0.5">User: {inc.user} · {inc.location}</div>
                      </div>
                      <GlowBadge color={inc.severity === 'danger' ? 'danger' : inc.severity === 'warning' ? 'warning' : 'highlight'}>
                        {inc.severity}
                      </GlowBadge>
                      <span className="text-[#64748B] text-xs">{inc.time}</span>
                    </motion.div>
                  ))}
                </div>
              )}
            </GlassCard>
          </div>

          {/* Right sidebar */}
          <div className="space-y-6">
            <motion.div variants={fadeSlideUp} initial="hidden" animate="visible" transition={{ delay: 0.1 }}>
              <MapPreviewCard />
            </motion.div>
            <motion.div variants={fadeSlideUp} initial="hidden" animate="visible" transition={{ delay: 0.2 }}>
              <GlassCard>
                <h3 className="text-[#E2E8F0] font-bold mb-4 flex items-center gap-2">
                  <Bell size={18} className="text-[#38BDF8]" /> System Alerts
                </h3>
                <StatusTimeline alerts={adminAlerts} />
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
