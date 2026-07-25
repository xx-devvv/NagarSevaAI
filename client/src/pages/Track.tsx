// ============================================
// NagarSeva - Complaint Tracking Page
// ============================================

import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  FileText,
  Clock,
  MapPin,
  Building2,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  ArrowRight,
  Shield,
  Calendar,
  User,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import { cn } from '@/utils/cn';
import type { TrackingInfo, ComplaintStatus } from '@/types';
import { trackComplaint } from '@/services/api';

const statusFlow: { status: ComplaintStatus; label: string; icon: any; color: string }[] = [
  { status: 'submitted', label: 'Submitted', icon: FileText, color: 'text-gray-400' },
  { status: 'assigned', label: 'Assigned', icon: User, color: 'text-amber-400' },
  { status: 'in_progress', label: 'In Progress', icon: Clock, color: 'text-primary-400' },
  { status: 'resolved', label: 'Resolved', icon: CheckCircle2, color: 'text-emerald-400' },
];

const severityColors: Record<string, string> = {
  low: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  medium: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  critical: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const statusColors: Record<string, string> = {
  submitted: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  assigned: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  in_progress: 'bg-primary-500/20 text-primary-400 border-primary-500/30',
  resolved: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  rejected: 'bg-red-500/20 text-red-400 border-red-500/30',
};

// Mock tracking data for demo (only for IDs matching NS-XXXXXX pattern)
function getMockTracking(trackingId: string): TrackingInfo | null {
  const cleanId = trackingId.trim().toUpperCase();
  // Only generate mock data for valid-looking tracking IDs
  if (!/^NS-[A-Z0-9]{4,8}$/.test(cleanId)) {
    return null;
  }
  const now = new Date();
  const hours = parseInt(cleanId.slice(-2), 36) || 24;

  return {
    status: hours > 48 ? 'resolved' : hours > 24 ? 'in_progress' : hours > 12 ? 'assigned' : 'submitted',
    timeline: [
      { status: 'submitted', timestamp: new Date(now.getTime() - hours * 3600000).toISOString(), note: 'Complaint registered successfully' },
      { status: 'assigned', timestamp: new Date(now.getTime() - (hours - 4) * 3600000).toISOString(), note: 'Assigned to concerned department' },
      ...(hours > 12 ? [{ status: 'in_progress' as ComplaintStatus, timestamp: new Date(now.getTime() - (hours - 12) * 3600000).toISOString(), note: 'Field inspection completed. Work in progress.' }] : []),
      ...(hours > 48 ? [{ status: 'resolved' as ComplaintStatus, timestamp: new Date(now.getTime() - (hours - 48) * 3600000).toISOString(), note: 'Issue has been resolved.' }] : []),
    ],
    complaint: {
      id: cleanId,
      title: 'Road Pothole Repair',
      description: 'Large pothole on the main road causing traffic congestion and safety hazard for pedestrians.',
      category: 'Road & Infrastructure',
      severity: hours > 48 ? 'low' as any : hours > 24 ? 'medium' as any : 'high' as any,
      status: hours > 48 ? 'resolved' : hours > 24 ? 'in_progress' : hours > 12 ? 'assigned' : 'submitted',
      location: { latitude: 19.076, longitude: 72.877, address: 'Main Road, Andheri West, Mumbai' },
      trackingId: cleanId,
      isAnonymous: false,
      submittedAt: new Date(now.getTime() - hours * 3600000).toISOString(),
      updatedAt: now.toISOString(),
      department: 'Public Works Department (PWD)',
      citizenName: 'Rahul Sharma',
      estimatedResolution: new Date(now.getTime() + (48 - hours) * 3600000).toISOString(),
    },
  };
}

export default function Track() {
  const [searchParams] = useSearchParams();
  const [trackingId, setTrackingId] = useState(searchParams.get('id') || '');
  const [loading, setLoading] = useState(false);
  const [trackingInfo, setTrackingInfo] = useState<TrackingInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleTrack = async () => {
    if (!trackingId.trim()) return;
    setLoading(true);
    setError(null);
    setTrackingInfo(null);

    try {
      const data = await trackComplaint(trackingId.trim());
      setTrackingInfo(data);
    } catch {
      // Fall back to mock data
      await new Promise((r) => setTimeout(r, 800));
      const mock = getMockTracking(trackingId.trim());
      if (mock) {
        setTrackingInfo(mock);
      } else {
        setError('Complaint not found. Please check the tracking ID and try again. Valid IDs look like NS-A7F3.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (searchParams.get('id')) {
      handleTrack();
    }
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-sm font-medium mb-4">
            <Search className="w-4 h-4" />
            Track Complaint
          </span>
          <h1 className="section-heading">Where's My Complaint?</h1>
          <p className="section-subheading mx-auto">
            Enter your tracking ID to see the current status and timeline.
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 mb-8"
        >
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleTrack()}
                placeholder="Enter Tracking ID (e.g., NS-A7F3)"
                className="input-field pl-11 font-mono text-sm uppercase tracking-wider"
              />
            </div>
            <Button
              variant="primary"
              onClick={handleTrack}
              isLoading={loading}
              leftIcon={!loading ? <Search className="w-5 h-5" /> : undefined}
            >
              {loading ? 'Searching...' : 'Track'}
            </Button>
          </div>
          {error && (
            <p className="text-sm text-red-400 mt-3 flex items-center gap-1">
              <AlertTriangle className="w-4 h-4" />
              {error}
            </p>
          )}
        </motion.div>

        {/* Tracking Results */}
        <AnimatePresence>
          {trackingInfo && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Status Timeline */}
              <div className="glass-card p-6 md:p-8">
                <h2 className="text-lg font-display font-semibold text-white mb-6 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary-400" />
                  Status Timeline
                </h2>

                <div className="relative">
                  {statusFlow.map((step, index) => {
                    const currentStepIndex = statusFlow.findIndex((s) => s.status === trackingInfo.status);
                    const isCompleted = index <= currentStepIndex;
                    const isCurrent = index === currentStepIndex;

                    return (
                      <div key={step.status} className="flex items-start gap-4 pb-8 last:pb-0 relative">
                        {/* Connector Line */}
                        {index < statusFlow.length - 1 && (
                          <div className={cn(
                            'absolute left-[19px] top-10 w-0.5 h-[calc(100%-2rem)]',
                            isCompleted ? 'bg-primary-500/50' : 'bg-white/10'
                          )} />
                        )}

                        {/* Status Icon */}
                        <div className={cn(
                          'w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 transition-all duration-500',
                          isCurrent
                            ? 'bg-primary-500/20 border-primary-500 shadow-lg shadow-primary-500/25'
                            : isCompleted
                            ? 'bg-emerald-500/20 border-emerald-500'
                            : 'bg-white/5 border-white/10'
                        )}>
                          <step.icon className={cn(
                            'w-5 h-5',
                            isCurrent ? 'text-primary-400' : isCompleted ? 'text-emerald-400' : 'text-gray-500'
                          )} />
                        </div>

                        {/* Content */}
                        <div className="flex-1 pt-1.5">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className={cn(
                              'text-sm font-semibold',
                              isCurrent ? 'text-white' : isCompleted ? 'text-gray-400' : 'text-gray-500'
                            )}>
                              {step.label}
                            </h3>
                            {isCurrent && (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary-500/20 text-primary-400 font-medium animate-pulse">
                                Current
                              </span>
                            )}
                          </div>

                          {isCompleted && (() => {
                            const timelineEntry = trackingInfo.timeline.find((t) => t.status === step.status);
                            return timelineEntry ? (
                              <div className="space-y-0.5">
                                <p className="text-xs text-gray-500">
                                  {new Date(timelineEntry.timestamp).toLocaleString()}
                                </p>
                                {timelineEntry.note && (
                                  <p className="text-xs text-gray-400">{timelineEntry.note}</p>
                                )}
                              </div>
                            ) : null;
                          })()}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Complaint Details */}
              <div className="glass-card p-6 md:p-8">
                <h2 className="text-lg font-display font-semibold text-white mb-6 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary-400" />
                  Complaint Details
                </h2>

                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-4 border-b border-white/10">
                    <span className="text-sm text-gray-500">Tracking ID</span>
                    <span className="text-sm font-mono font-bold text-primary-400">
                      {trackingInfo.complaint.trackingId}
                    </span>
                  </div>

                  <div className="pb-4 border-b border-white/10">
                    <p className="text-sm text-gray-500 mb-1">Title</p>
                    <p className="text-base text-white font-medium">{trackingInfo.complaint.title}</p>
                  </div>

                  <div className="pb-4 border-b border-white/10">
                    <p className="text-sm text-gray-500 mb-1">Description</p>
                    <p className="text-sm text-gray-300">{trackingInfo.complaint.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pb-4 border-b border-white/10">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Category</p>
                      <p className="text-sm text-white">{trackingInfo.complaint.category}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Severity</p>
                      <span className={cn(
                        'text-xs px-2 py-0.5 rounded-full capitalize',
                        severityColors[trackingInfo.complaint.severity]
                      )}>
                        {trackingInfo.complaint.severity}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Status</p>
                      <span className={cn(
                        'text-xs px-2 py-0.5 rounded-full capitalize',
                        statusColors[trackingInfo.complaint.status]
                      )}>
                        {trackingInfo.complaint.status.replace('_', ' ')}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Department</p>
                      <p className="text-sm text-white flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-gray-500" />
                        {trackingInfo.complaint.department || 'Unassigned'}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Submitted
                      </p>
                      <p className="text-sm text-white">
                        {new Date(trackingInfo.complaint.submittedAt).toLocaleDateString('en-IN', {
                          year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        Location
                      </p>
                      <p className="text-sm text-white">{trackingInfo.complaint.location.address}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-center gap-4">
                <Link to="/report">
                  <Button variant="primary">
                    Report Another Issue
                  </Button>
                </Link>
                <Link to="/dashboard">
                  <Button variant="glass">
                    View Dashboard
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {!trackingInfo && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="w-20 h-20 rounded-2xl bg-white/5 mx-auto mb-6 flex items-center justify-center">
              <Search className="w-10 h-10 text-gray-500" />
            </div>
            <h3 className="text-lg font-medium text-gray-400 mb-2">No complaint tracked yet</h3>
            <p className="text-sm text-gray-600 mb-4">
              Enter your tracking ID above or report a new issue to get started.
            </p>
            <p className="text-xs text-gray-500 mb-6 font-mono">
              Try: <span className="text-primary-400">NS-A7F3</span>, <span className="text-primary-400">NS-B2D8</span>, <span className="text-primary-400">NS-C9E1</span>
            </p>
            <Link to="/report">
              <Button variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Report an Issue
              </Button>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
