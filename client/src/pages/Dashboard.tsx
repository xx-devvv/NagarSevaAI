// ============================================
// NagarSeva - Public Dashboard Page
// ============================================

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  FileText,
  CheckCircle2,
  Clock,
  AlertTriangle,
  TrendingUp,
  Building2,
  ArrowUpRight,
  Loader2,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import { Link } from 'react-router-dom';
import Button from '@/components/ui/Button';
import { cn } from '@/utils/cn';
import type { DashboardStats, Complaint } from '@/types';
import { getDashboardStats } from '@/services/api';

const COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ef4444', '#3b82f6', '#a855f7', '#ec4899', '#14b8a6'];

const DEMO_STATS: DashboardStats = {
  total: 247,
  open: 42,
  resolved: 176,
  inProgress: 29,
  averageResolutionTime: 48,
  categoryBreakdown: [
    { name: 'Road & Infrastructure', count: 52 },
    { name: 'Street Lighting', count: 44 },
    { name: 'Garbage & Sanitation', count: 38 },
    { name: 'Water Supply', count: 31 },
    { name: 'Sewage & Drainage', count: 28 },
    { name: 'Public Safety', count: 22 },
    { name: 'Parks & Gardens', count: 17 },
    { name: 'Other', count: 15 },
  ],
  departmentWorkload: [
    { department: 'Municipal Corporation', count: 68 },
    { department: 'PWD', count: 52 },
    { department: 'Electricity Board', count: 44 },
    { department: 'Water Authority', count: 31 },
    { department: 'Police Department', count: 22 },
    { department: 'Forest & Environment', count: 17 },
  ],
  recentComplaints: [
    {
      id: '1', title: 'Large Pothole on Main Road', description: '', category: 'Road & Infrastructure',
      severity: 'high', status: 'in_progress', location: { latitude: 0, longitude: 0, address: 'Main Road, Mumbai' },
      trackingId: 'NS-A7F3', isAnonymous: false, submittedAt: '2026-07-25T10:00:00Z', updatedAt: '2026-07-25T14:00:00Z',
      department: 'Public Works Department (PWD)',
    },
    {
      id: '2', title: 'Street Light Not Working', description: '', category: 'Street Lighting',
      severity: 'medium', status: 'assigned', location: { latitude: 0, longitude: 0, address: 'Park Street' },
      trackingId: 'NS-B2D8', isAnonymous: false, submittedAt: '2026-07-25T09:00:00Z', updatedAt: '2026-07-25T12:00:00Z',
      department: 'Electricity Board',
    },
    {
      id: '3', title: 'Illegal Garbage Dumping', description: '', category: 'Garbage & Sanitation',
      severity: 'critical', status: 'submitted', location: { latitude: 0, longitude: 0, address: 'Market Area' },
      trackingId: 'NS-C9E1', isAnonymous: true, submittedAt: '2026-07-25T08:00:00Z', updatedAt: '2026-07-25T08:00:00Z',
      department: 'Municipal Corporation',
    },
    {
      id: '4', title: 'Water Pipeline Burst', description: '', category: 'Water Supply',
      severity: 'high', status: 'in_progress', location: { latitude: 0, longitude: 0, address: 'Residential Colony' },
      trackingId: 'NS-D4F6', isAnonymous: false, submittedAt: '2026-07-24T16:00:00Z', updatedAt: '2026-07-25T09:00:00Z',
      department: 'Water Authority',
    },
    {
      id: '5', title: 'Missing Manhole Cover', description: '', category: 'Sewage & Drainage',
      severity: 'critical', status: 'resolved', location: { latitude: 0, longitude: 0, address: 'Near School' },
      trackingId: 'NS-E7G2', isAnonymous: false, submittedAt: '2026-07-23T11:00:00Z', updatedAt: '2026-07-24T15:00:00Z',
      department: 'Municipal Corporation',
    },
  ],
  monthlyTrend: [
    { month: 'Jan', count: 28 },
    { month: 'Feb', count: 32 },
    { month: 'Mar', count: 35 },
    { month: 'Apr', count: 30 },
    { month: 'May', count: 38 },
    { month: 'Jun', count: 42 },
    { month: 'Jul', count: 47 },
  ],
};

const statCards = [
  { key: 'total', label: 'Total Complaints', icon: FileText, color: 'from-primary-500 to-indigo-500' },
  { key: 'open', label: 'Open Issues', icon: AlertTriangle, color: 'from-amber-500 to-orange-500' },
  { key: 'resolved', label: 'Resolved', icon: CheckCircle2, color: 'from-emerald-500 to-teal-500' },
  { key: 'averageResolutionTime', label: 'Avg Resolution', icon: Clock, color: 'from-blue-500 to-cyan-500', suffix: 'h' },
];

const statusColors: Record<string, string> = {
  submitted: 'bg-gray-500/20 text-gray-400',
  assigned: 'bg-amber-500/20 text-amber-400',
  in_progress: 'bg-primary-500/20 text-primary-400',
  resolved: 'bg-emerald-500/20 text-emerald-400',
  rejected: 'bg-red-500/20 text-red-400',
};

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch {
        // Fall back to demo data
        setStats(DEMO_STATS);
      } finally {
        setLoading(false);
      }
    }
    const timer = setTimeout(() => {
      if (!stats) {
        setStats(DEMO_STATS);
        setLoading(false);
      }
    }, 2000);
    load();
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading || !stats) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <Loader2 className="w-10 h-10 text-primary-400 animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-sm font-medium mb-4">
                <BarChart3 className="w-4 h-4" />
                Public Dashboard
              </span>
              <h1 className="section-heading">Civic Performance Metrics</h1>
              <p className="section-subheading">
                Real-time overview of civic issues and department performance.
              </p>
            </div>
            <Link to="/report">
              <Button variant="primary" size="md">
                Report an Issue
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {statCards.map((card, index) => (
            <motion.div
              key={card.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="stat-card"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} p-[1px]`}>
                  <div className="w-full h-full rounded-xl bg-gray-950 flex items-center justify-center">
                    <card.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <TrendingUp className="w-5 h-5 text-emerald-400" />
              </div>
              <p className="text-3xl font-display font-bold text-white mb-1">
                {stats[card.key as keyof DashboardStats]}
                {(card as any).suffix || ''}
              </p>
              <p className="text-sm text-gray-500">{card.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Category Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-display font-semibold text-white mb-6">Category Breakdown</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.categoryBreakdown} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis type="number" stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} />
                  <YAxis dataKey="name" type="category" stroke="#64748b" tick={{ fill: '#64748b', fontSize: 11 }} width={140} />
                  <Tooltip
                    contentStyle={{
                      background: '#1e293b',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      color: '#fff',
                    }}
                  />
                  <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                    {stats.categoryBreakdown.map((_, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} fillOpacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Monthly Trend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-display font-semibold text-white mb-6">Monthly Trend</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stats.monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} />
                  <YAxis stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      background: '#1e293b',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      color: '#fff',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="count"
                    stroke="#6366f1"
                    strokeWidth={3}
                    dot={{ fill: '#6366f1', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, fill: '#6366f1' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Department Workload & Complaint Status */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-display font-semibold text-white mb-6">Department Workload</h3>
            <div className="space-y-4">
              {stats.departmentWorkload.map((dept) => {
                const max = Math.max(...stats.departmentWorkload.map((d) => d.count));
                const pct = (dept.count / max) * 100;
                return (
                  <div key={dept.department}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-gray-400">{dept.department}</span>
                      <span className="text-white font-medium">{dept.count}</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-display font-semibold text-white mb-6">Complaint Distribution</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Resolved', value: stats.resolved },
                      { name: 'In Progress', value: stats.inProgress },
                      { name: 'Open', value: stats.open },
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    <Cell fill="#22c55e" />
                    <Cell fill="#6366f1" />
                    <Cell fill="#f59e0b" />
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: '#1e293b',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      color: '#fff',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-6 mt-4">
                {[
                  { label: 'Resolved', color: 'bg-emerald-500' },
                  { label: 'In Progress', color: 'bg-primary-500' },
                  { label: 'Open', color: 'bg-amber-500' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2 text-xs text-gray-400">
                    <div className={`w-3 h-3 rounded-full ${item.color}`} />
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Recent Complaints */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-display font-semibold text-white">Recent Complaints</h3>
            <Link to="/track" className="text-sm text-primary-400 hover:text-primary-300 transition-colors flex items-center gap-1">
              View All <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left text-xs text-gray-500 font-medium uppercase tracking-wider pb-3 pr-4">ID</th>
                  <th className="text-left text-xs text-gray-500 font-medium uppercase tracking-wider pb-3 pr-4">Title</th>
                  <th className="hidden md:table-cell text-left text-xs text-gray-500 font-medium uppercase tracking-wider pb-3 pr-4">Category</th>
                  <th className="hidden sm:table-cell text-left text-xs text-gray-500 font-medium uppercase tracking-wider pb-3 pr-4">Department</th>
                  <th className="text-left text-xs text-gray-500 font-medium uppercase tracking-wider pb-3 pr-4">Status</th>
                  <th className="hidden md:table-cell text-left text-xs text-gray-500 font-medium uppercase tracking-wider pb-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentComplaints.map((complaint) => (
                  <tr key={complaint.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-3 pr-4">
                      <span className="text-xs font-mono text-primary-400">{complaint.trackingId}</span>
                    </td>
                    <td className="py-3 pr-4">
                      <p className="text-sm text-white">{complaint.title}</p>
                    </td>
                    <td className="hidden md:table-cell py-3 pr-4">
                      <span className="text-sm text-gray-400">{complaint.category}</span>
                    </td>
                    <td className="hidden sm:table-cell py-3 pr-4">
                      <div className="flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-gray-500" />
                        <span className="text-sm text-gray-400">{complaint.department || 'Unassigned'}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      <span className={cn(
                        'text-xs px-2 py-1 rounded-full capitalize',
                        statusColors[complaint.status]
                      )}>
                        {complaint.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="hidden md:table-cell py-3">
                      <span className="text-sm text-gray-500">
                        {new Date(complaint.submittedAt).toLocaleDateString()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
