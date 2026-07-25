// ============================================
// NagarSeva - Authority Dashboard
// ============================================

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  Search,
  Filter,
  Clock,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ArrowUpRight,
  Loader2,
  RefreshCw,
  X,
  MessageSquare,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import { cn } from '@/utils/cn';
import type { Complaint, ComplaintStatus, Severity } from '@/types';
import { listComplaints, updateComplaintStatus as apiUpdateStatus } from '@/services/api';
import toast from 'react-hot-toast';

const DEPARTMENTS = ['All', 'Municipal Corporation', 'Public Works Department (PWD)', 'Electricity Board', 'Water Authority', 'Police Department', 'Forest & Environment'];
const PRIORITIES: { value: string; label: string; color: string }[] = [
  { value: 'all', label: 'All', color: '' },
  { value: 'critical', label: 'Critical', color: 'bg-red-500/20 text-red-400' },
  { value: 'high', label: 'High', color: 'bg-orange-500/20 text-orange-400' },
  { value: 'medium', label: 'Medium', color: 'bg-amber-500/20 text-amber-400' },
  { value: 'low', label: 'Low', color: 'bg-blue-500/20 text-blue-400' },
];
const STATUS_FILTERS = ['All', 'submitted', 'assigned', 'in_progress', 'resolved'];
const STATUS_OPTIONS: ComplaintStatus[] = ['submitted', 'assigned', 'in_progress', 'resolved', 'rejected'];

const statusColors: Record<string, string> = {
  submitted: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  assigned: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  in_progress: 'bg-primary-500/20 text-primary-400 border-primary-500/30',
  resolved: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  rejected: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const severityColors: Record<string, string> = {
  low: 'bg-blue-500/20 text-blue-400',
  medium: 'bg-amber-500/20 text-amber-400',
  high: 'bg-orange-500/20 text-orange-400',
  critical: 'bg-red-500/20 text-red-400',
};

const DEMO_AUTHORITY_COMPLAINTS: Complaint[] = [
  {
    id: '1', title: 'Large Pothole on Main Road', description: 'Deep pothole measuring 3ft wide causing vehicle damage', category: 'Road & Infrastructure',
    severity: 'high', status: 'in_progress', location: { latitude: 19.076, longitude: 72.877, address: 'Main Road, Mumbai' },
    trackingId: 'NS-A7F3', isAnonymous: false, submittedAt: '2026-07-22T10:00:00Z', updatedAt: '2026-07-25T10:00:00Z',
    department: 'Public Works Department (PWD)', citizenName: 'Rahul Sharma', citizenEmail: 'rahul@example.com', notes: 'Field inspection completed',
  },
  {
    id: '2', title: 'Street Light Not Working', description: '3 consecutive street lights not working for 2 weeks', category: 'Street Lighting',
    severity: 'medium', status: 'assigned', location: { latitude: 19.08, longitude: 72.88, address: 'Park Street, Mumbai' },
    trackingId: 'NS-B2D8', isAnonymous: false, submittedAt: '2026-07-20T10:00:00Z', updatedAt: '2026-07-23T10:00:00Z',
    department: 'Electricity Board', citizenName: 'Anita Desai',
  },
  {
    id: '3', title: 'Illegal Garbage Dumping', description: 'Ongoing illegal dumping in residential area causing health hazard', category: 'Garbage & Sanitation',
    severity: 'critical', status: 'submitted', location: { latitude: 19.072, longitude: 72.87, address: 'Market Area, Mumbai' },
    trackingId: 'NS-C9E1', isAnonymous: true, submittedAt: '2026-07-25T08:00:00Z', updatedAt: '2026-07-25T08:00:00Z',
    department: 'Municipal Corporation', notes: 'Escalated - 72 hours without update',
  },
  {
    id: '4', title: 'Water Pipe Burst', description: 'Major water pipeline burst causing water logging and wastage', category: 'Water Supply',
    severity: 'high', status: 'in_progress', location: { latitude: 19.084, longitude: 72.885, address: 'Residential Colony, Mumbai' },
    trackingId: 'NS-D4F6', isAnonymous: false, submittedAt: '2026-07-19T16:00:00Z', updatedAt: '2026-07-24T09:00:00Z',
    department: 'Water Authority', citizenName: 'Vikram Singh',
  },
  {
    id: '5', title: 'Manhole Cover Missing', description: 'Open manhole near school posing danger to children', category: 'Sewage & Drainage',
    severity: 'critical', status: 'resolved', location: { latitude: 19.068, longitude: 72.865, address: 'Near Public School, Mumbai' },
    trackingId: 'NS-E7G2', isAnonymous: false, submittedAt: '2026-07-18T11:00:00Z', updatedAt: '2026-07-20T15:00:00Z',
    department: 'Municipal Corporation', citizenName: 'Priya Sharma', notes: 'Resolved - cover replaced',
  },
  {
    id: '6', title: 'Unsafe Area - Poor Lighting', description: 'Area poorly lit and multiple incidents reported', category: 'Public Safety',
    severity: 'high', status: 'assigned', location: { latitude: 19.09, longitude: 72.89, address: 'Subway Area, Mumbai' },
    trackingId: 'NS-F1H4', isAnonymous: true, submittedAt: '2026-07-17T10:00:00Z', updatedAt: '2026-07-22T10:00:00Z',
    department: 'Police Department', notes: 'Escalated - 5+ days unresolved',
  },
];

function getHoursSince(dateStr: string): number {
  return Math.floor((Date.now() - new Date(dateStr).getTime()) / 3600000);
}

export default function Authority() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await listComplaints({ limit: 20 });
        setComplaints(data.complaints);
      } catch {
        setComplaints(DEMO_AUTHORITY_COMPLAINTS);
      } finally {
        setLoading(false);
      }
    }
    const timer = setTimeout(() => {
      if (loading) {
        setComplaints(DEMO_AUTHORITY_COMPLAINTS);
        setLoading(false);
      }
    }, 2000);
    load();
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getStatusUpdateNote = (status: ComplaintStatus): string => {
    switch (status) {
      case 'assigned': return 'Assigned to department officer for action';
      case 'in_progress': return 'Work is in progress on this complaint';
      case 'resolved': return 'Issue has been resolved and verified';
      case 'rejected': return 'Complaint rejected after review';
      default: return 'Status updated';
    }
  };

  const handleStatusUpdate = async (id: string, newStatus: ComplaintStatus) => {
    setUpdating(id);
    try {
      await apiUpdateStatus(id, { status: newStatus, notes: getStatusUpdateNote(newStatus) });
    } catch {
      // Fall back to local state update
      await new Promise((r) => setTimeout(r, 600));
    }
    setComplaints((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: newStatus, updatedAt: new Date().toISOString(), notes: getStatusUpdateNote(newStatus) }
          : c
      )
    );
    setUpdating(null);
    toast.success(`Complaint ${newStatus.replace('_', ' ')} successfully`);
  };

  const filteredComplaints = complaints.filter((c) => {
    if (searchQuery && !c.title.toLowerCase().includes(searchQuery.toLowerCase()) && !c.trackingId.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (departmentFilter !== 'All' && c.department !== departmentFilter) return false;
    if (priorityFilter !== 'all' && c.severity !== priorityFilter) return false;
    if (statusFilter !== 'All' && c.status !== statusFilter) return false;
    return true;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <Loader2 className="w-10 h-10 text-primary-400 animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading authority dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm font-medium mb-4">
                <Building2 className="w-4 h-4" />
                Authority Dashboard
              </span>
              <h1 className="section-heading">Complaint Management</h1>
              <p className="section-subheading">
                Review, assign, and update civic complaints across departments.
              </p>
            </div>
            <Button variant="glass" size="sm" onClick={() => {
              setLoading(true);
              setSearchQuery('');
              setDepartmentFilter('All');
              setPriorityFilter('all');
              setStatusFilter('All');
              setSelectedComplaint(null);
              setTimeout(() => {
                setComplaints(DEMO_AUTHORITY_COMPLAINTS);
                setLoading(false);
                toast.success('Dashboard refreshed');
              }, 600);
            }} leftIcon={<RefreshCw className="w-4 h-4" />}>
              Refresh
            </Button>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-4 mb-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title or ID..."
                className="input-field pl-10 py-2 text-sm"
              />
            </div>
            <select value={departmentFilter} onChange={(e) => setDepartmentFilter(e.target.value)} className="input-field py-2 text-sm">
              {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} className="input-field py-2 text-sm">
              {PRIORITIES.map((p) => <option key={p.value} value={p.value}>{p.label} Priority</option>)}
            </select>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input-field py-2 text-sm">
              {STATUS_FILTERS.map((s) => <option key={s} value={s}>{s === 'All' ? 'All Status' : s.replace('_', ' ')}</option>)}
            </select>
          </div>
        </motion.div>

        {/* Complaints List */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          {filteredComplaints.length === 0 ? (
            <div className="glass-card p-12 text-center">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-white mb-2">All Caught Up!</h3>
              <p className="text-sm text-gray-500">No complaints match the current filters.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredComplaints.map((complaint) => {
                const hoursSince = getHoursSince(complaint.submittedAt);
                const isEscalated = hoursSince > 72 && complaint.status !== 'resolved';
                const isCriticallyLate = hoursSince > 120 && complaint.status !== 'resolved';

                return (
                  <motion.div
                    key={complaint.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      'glass-card p-5 hover:bg-white/[0.07] transition-all duration-300',
                      isCriticallyLate && 'border-red-500/30 bg-red-500/5',
                      isEscalated && !isCriticallyLate && 'border-amber-500/30 bg-amber-500/5'
                    )}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {isEscalated && (
                            <AlertTriangle className={cn(
                              'w-4 h-4 shrink-0',
                              isCriticallyLate ? 'text-red-400' : 'text-amber-400'
                            )} />
                          )}
                          <h3 className="text-base font-semibold text-white truncate">{complaint.title}</h3>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mt-1">
                          <span className="font-mono text-primary-400">{complaint.trackingId}</span>
                          <span>•</span>
                          <span>{complaint.department}</span>
                          <span>•</span>
                          <span>{complaint.category}</span>
                          <span>•</span>
                          <span>{hoursSince}h ago</span>
                          {complaint.citizenName && (
                            <>
                              <span>•</span>
                              <span>{complaint.isAnonymous ? 'Anonymous' : complaint.citizenName}</span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className={cn(
                          'text-xs px-2 py-1 rounded-full capitalize',
                          severityColors[complaint.severity]
                        )}>
                          {complaint.severity}
                        </span>
                        <span className={cn(
                          'text-xs px-2 py-1 rounded-full capitalize',
                          statusColors[complaint.status]
                        )}>
                          {complaint.status.replace('_', ' ')}
                        </span>
                        <button
                          onClick={() => setSelectedComplaint(selectedComplaint?.id === complaint.id ? null : complaint)}
                          className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                        >
                          <ChevronDown className={cn(
                            'w-4 h-4 text-gray-400 transition-transform',
                            selectedComplaint?.id === complaint.id && 'rotate-180'
                          )} />
                        </button>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    <AnimatePresence>
                      {selectedComplaint?.id === complaint.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 pt-4 border-t border-white/10">
                            <p className="text-sm text-gray-400 mb-3">{complaint.description}</p>

                            {complaint.notes && (
                              <div className="bg-white/5 rounded-lg p-3 mb-4 flex items-start gap-2">
                                <MessageSquare className="w-4 h-4 text-primary-400 mt-0.5 shrink-0" />
                                <div>
                                  <p className="text-xs text-gray-500 mb-0.5">Latest Note</p>
                                  <p className="text-sm text-gray-300">{complaint.notes}</p>
                                </div>
                              </div>
                            )}

                            {/* Location */}
                            <p className="text-xs text-gray-500 mb-4">
                              📍 {complaint.location.address}
                            </p>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap gap-2">
                              {STATUS_OPTIONS.map((status) => {
                                if (status === complaint.status) return null;
                                return (
                                  <button
                                    key={status}
                                    onClick={() => handleStatusUpdate(complaint.id, status)}
                                    disabled={updating === complaint.id}
                                    className={cn(
                                      'px-3 py-1.5 rounded-lg text-xs font-medium transition-all border',
                                      statusColors[status],
                                      updating === complaint.id && 'opacity-50 cursor-not-allowed'
                                    )}
                                  >
                                    {updating === complaint.id ? (
                                      <Loader2 className="w-3 h-3 animate-spin inline mr-1" />
                                    ) : null}
                                    Move to {status.replace('_', ' ')}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
