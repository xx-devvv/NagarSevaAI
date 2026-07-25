// ============================================
// NagarSeva - Safety Map Page with Leaflet
// ============================================

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Filter,
  Layers,
  AlertTriangle,
  Loader2,
  X,
  Clock,
  Shield,
  Navigation,
  ChevronDown,
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import Button from '@/components/ui/Button';
import { cn } from '@/utils/cn';
import type { Complaint, Severity } from '@/types';
import { listComplaints } from '@/services/api';

// Fix Leaflet default icon issue - use inline SVG instead of broken imports
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom icons for different severities
const severityIcons: Record<Severity, L.DivIcon> = {
  low: L.divIcon({
    className: 'custom-marker',
    html: '<div style="background:#22c55e;width:16px;height:16px;border-radius:50%;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3)"></div>',
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  }),
  medium: L.divIcon({
    className: 'custom-marker',
    html: '<div style="background:#f59e0b;width:18px;height:18px;border-radius:50%;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3)"></div>',
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  }),
  high: L.divIcon({
    className: 'custom-marker',
    html: '<div style="background:#f97316;width:20px;height:20px;border-radius:50%;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3)"></div>',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  }),
  critical: L.divIcon({
    className: 'custom-marker',
    html: '<div style="background:#ef4444;width:22px;height:22px;border-radius:50%;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3)"></div>',
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  }),
};

const CATEGORIES = [
  'All',
  'Road & Infrastructure',
  'Street Lighting',
  'Garbage & Sanitation',
  'Water Supply',
  'Sewage & Drainage',
  'Public Safety',
  'Parks & Gardens',
];

const SEVERITY_OPTIONS = ['All', 'low', 'medium', 'high', 'critical'] as const;
const TIME_OPTIONS = ['All', 'Morning (6-12)', 'Afternoon (12-18)', 'Evening (18-24)', 'Night (0-6)'] as const;

const DEMO_COMPLAINTS: Complaint[] = [
  {
    id: '1', title: 'Large Pothole on Main Road', description: 'Deep pothole measuring 3ft wide causing vehicle damage and traffic congestion.', category: 'Road & Infrastructure',
    severity: 'high', status: 'in_progress', location: { latitude: 19.076, longitude: 72.877, address: 'Main Road, Andheri West, Mumbai' },
    trackingId: 'NS-A7F3', isAnonymous: false, submittedAt: '2026-07-24T08:30:00Z', updatedAt: '2026-07-25T14:00:00Z',
    department: 'Public Works Department (PWD)',
  },
  {
    id: '2', title: 'Broken Street Light', description: 'Three consecutive street lights not functioning for over two weeks.', category: 'Street Lighting',
    severity: 'medium', status: 'assigned', location: { latitude: 19.08, longitude: 72.88, address: 'Park Street, Bandra West, Mumbai' },
    trackingId: 'NS-B2D8', isAnonymous: false, submittedAt: '2026-07-19T14:00:00Z', updatedAt: '2026-07-22T10:00:00Z',
    department: 'Electricity Board',
  },
  {
    id: '3', title: 'Illegal Garbage Dumping', description: 'Ongoing illegal dumping in residential area causing health hazards.', category: 'Garbage & Sanitation',
    severity: 'critical', status: 'submitted', location: { latitude: 19.072, longitude: 72.87, address: 'Market Area, Kurla, Mumbai' },
    trackingId: 'NS-C9E1', isAnonymous: true, submittedAt: '2026-07-25T06:00:00Z', updatedAt: '2026-07-25T06:00:00Z',
    department: 'Municipal Corporation',
  },
  {
    id: '4', title: 'Water Pipeline Burst', description: 'Major water pipeline burst causing water logging and wastage of drinking water.', category: 'Water Supply',
    severity: 'high', status: 'resolved', location: { latitude: 19.084, longitude: 72.885, address: 'Sainik Colony, Juhu, Mumbai' },
    trackingId: 'NS-D4F6', isAnonymous: false, submittedAt: '2026-07-15T09:00:00Z', updatedAt: '2026-07-18T16:00:00Z',
    department: 'Water Authority',
  },
  {
    id: '5', title: 'Unsafe Area Near Subway', description: 'Poor lighting and multiple harassment incidents reported after dark.', category: 'Public Safety',
    severity: 'high', status: 'in_progress', location: { latitude: 19.068, longitude: 72.865, address: 'Subway Station, Dadar, Mumbai' },
    trackingId: 'NS-E2G7', isAnonymous: true, submittedAt: '2026-07-21T22:00:00Z', updatedAt: '2026-07-24T11:00:00Z',
    department: 'Police Department',
  },
  {
    id: '6', title: 'Blocked Drainage Line', description: 'Drainage completely blocked for a week causing water stagnation and mosquito breeding.', category: 'Sewage & Drainage',
    severity: 'critical', status: 'submitted', location: { latitude: 19.07, longitude: 72.875, address: 'Shivaji Nagar, Mumbai' },
    trackingId: 'NS-F4H1', isAnonymous: false, submittedAt: '2026-07-25T07:00:00Z', updatedAt: '2026-07-25T07:00:00Z',
    department: 'Municipal Corporation',
  },
  {
    id: '7', title: 'Park Play Equipment Broken', description: 'Children play equipment in community park is damaged and has sharp edges.', category: 'Parks & Gardens',
    severity: 'medium', status: 'assigned', location: { latitude: 19.078, longitude: 72.882, address: 'Nehru Park, Vile Parle, Mumbai' },
    trackingId: 'NS-G5J2', isAnonymous: false, submittedAt: '2026-07-20T11:00:00Z', updatedAt: '2026-07-23T09:00:00Z',
    department: 'Forest & Environment',
  },
  {
    id: '8', title: 'Missing Manhole Cover', description: 'Open manhole near school entrance posing immediate danger to children.', category: 'Sewage & Drainage',
    severity: 'critical', status: 'resolved', location: { latitude: 19.074, longitude: 72.869, address: 'Near Municipal School, Mumbai' },
    trackingId: 'NS-H6K3', isAnonymous: false, submittedAt: '2026-07-14T07:30:00Z', updatedAt: '2026-07-16T15:00:00Z',
    department: 'Municipal Corporation',
  },
  {
    id: '9', title: 'Late Night Construction Noise', description: 'Construction site operating beyond permissible hours causing sleep disturbance.', category: 'Noise Pollution',
    severity: 'medium', status: 'in_progress', location: { latitude: 19.082, longitude: 72.883, address: 'Under Construction Site, Mumbai' },
    trackingId: 'NS-I7L4', isAnonymous: true, submittedAt: '2026-07-22T23:00:00Z', updatedAt: '2026-07-25T10:00:00Z',
    department: 'Police Department',
  },
  {
    id: '10', title: 'Encroachment on Footpath', description: 'Shop encroaching on public footpath forcing pedestrians onto road.', category: 'Encroachment',
    severity: 'medium', status: 'submitted', location: { latitude: 19.079, longitude: 72.886, address: 'Market Street, Mumbai' },
    trackingId: 'NS-J8M5', isAnonymous: false, submittedAt: '2026-07-23T10:00:00Z', updatedAt: '2026-07-23T10:00:00Z',
    department: 'Municipal Corporation',
  },
];

export default function SafetyMap() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('All');
  const [selectedTimeOfDay, setSelectedTimeOfDay] = useState<string>('All');
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [mapError, setMapError] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const center: [number, number] = [19.076, 72.877]; // Mumbai

  useEffect(() => {
    async function load() {
      try {
        const data = await listComplaints({ limit: 50 });
        setComplaints(data.complaints);
      } catch {
        setComplaints(DEMO_COMPLAINTS);
      } finally {
        setLoading(false);
      }
    }
    // Fallback if backend doesn't respond within 2s
    const timer = setTimeout(() => {
      if (loading) {
        setComplaints(DEMO_COMPLAINTS);
        setLoading(false);
      }
    }, 2000);
    load();
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredComplaints = useMemo(() => {
    return complaints.filter((c) => {
      if (selectedCategory !== 'All' && c.category !== selectedCategory) return false;
      if (selectedSeverity !== 'All' && c.severity !== selectedSeverity) return false;
      if (selectedTimeOfDay !== 'All') {
        const hour = new Date(c.submittedAt).getHours();
        if (selectedTimeOfDay === 'Morning (6-12)' && (hour < 6 || hour >= 12)) return false;
        if (selectedTimeOfDay === 'Afternoon (12-18)' && (hour < 12 || hour >= 18)) return false;
        if (selectedTimeOfDay === 'Evening (18-24)' && (hour < 18 || hour >= 24)) return false;
        if (selectedTimeOfDay === 'Night (0-6)' && (hour < 0 || hour >= 6)) return false;
      }
      return true;
    });
  }, [complaints, selectedCategory, selectedSeverity, selectedTimeOfDay]);

  const getSeverityColor = (severity: Severity) => {
    switch (severity) {
      case 'critical': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'high': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'medium': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'low': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved': return 'text-emerald-400';
      case 'in_progress': return 'text-primary-400';
      case 'assigned': return 'text-amber-400';
      default: return 'text-gray-400';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <Loader2 className="w-10 h-10 text-primary-400 animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading safety map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Map Container - full screen minus nav */}
      <div className="relative h-[calc(100vh-4rem)]">
        {mapError ? (
          <FallbackMap complaints={filteredComplaints} />
        ) : (
          <>
            <MapContainer
              center={center}
              zoom={13}
              className="w-full h-full z-0"
              whenReady={() => {}}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                eventHandlers={{
                  tileerror: () => setMapError(true),
                }}
              />

              {/* Unsafe zones (heat circles) */}
              <Circle
                center={[19.068, 72.865]}
                radius={200}
                pathOptions={{
                  color: '#ef4444',
                  fillColor: '#ef4444',
                  fillOpacity: 0.1,
                  weight: 2,
                  dashArray: '5,10',
                }}
              />

              {/* Complaint Markers */}
              {filteredComplaints.map((complaint) => (
                <Marker
                  key={complaint.id}
                  position={[complaint.location.latitude, complaint.location.longitude]}
                  icon={severityIcons[complaint.severity]}
                  eventHandlers={{
                    click: () => setSelectedComplaint(complaint),
                  }}
                >
                  <Popup>
                    <div className="min-w-[220px]" style={{ color: '#111827' }}>
                      <p className="font-semibold text-sm mb-1" style={{ color: '#111827' }}>{complaint.title}</p>
                      <p className="text-xs mb-1" style={{ color: '#6b7280' }}>{complaint.category}</p>
                      <span className={`inline-block text-xs px-2 py-0.5 rounded-full capitalize font-medium ${
                        complaint.severity === 'critical' ? 'bg-red-100 text-red-700' :
                        complaint.severity === 'high' ? 'bg-orange-100 text-orange-700' :
                        complaint.severity === 'medium' ? 'bg-amber-100 text-amber-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {complaint.severity}
                      </span>
                      <p className="text-xs mt-1.5" style={{ color: '#6b7280' }}>{complaint.trackingId}</p>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>

            {/* Overlay UI */}
            <div className="absolute top-4 left-4 right-4 z-[1000] pointer-events-none">
              <div className="max-w-7xl mx-auto pointer-events-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="glass-card px-4 py-2 inline-flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary-400" />
                    <span className="text-sm text-white font-medium">
                      {filteredComplaints.length} Issues Reported
                    </span>
                  </div>
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="glass-card p-2.5 hover:bg-white/10 transition-colors"
                  >
                    <Filter className="w-5 h-5 text-gray-300" />
                  </button>
                </div>

                {/* Filters */}
                <AnimatePresence>
                  {showFilters && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="glass-card p-4 mb-3"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs text-gray-500 mb-2">Category</label>
                          <div className="flex flex-wrap gap-1.5">
                            {CATEGORIES.map((cat) => (
                              <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={cn(
                                  'px-3 py-1 rounded-lg text-xs font-medium transition-all',
                                  selectedCategory === cat
                                    ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                                    : 'bg-white/5 text-gray-400 border border-white/10 hover:border-white/20'
                                )}
                              >
                                {cat}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs text-gray-500 mb-2">Severity</label>
                          <div className="flex flex-wrap gap-1.5">
                            {SEVERITY_OPTIONS.map((sev) => (
                              <button
                                key={sev}
                                onClick={() => setSelectedSeverity(sev)}
                                className={cn(
                                  'px-3 py-1 rounded-lg text-xs font-medium capitalize transition-all',
                                  selectedSeverity === sev
                                    ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                                    : 'bg-white/5 text-gray-400 border border-white/10 hover:border-white/20'
                                )}
                              >
                                {sev}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs text-gray-500 mb-2">Time of Day</label>
                          <div className="flex flex-wrap gap-1.5">
                            {TIME_OPTIONS.map((time) => (
                              <button
                                key={time}
                                onClick={() => setSelectedTimeOfDay(time)}
                                className={cn(
                                  'px-3 py-1 rounded-lg text-xs font-medium transition-all',
                                  selectedTimeOfDay === time
                                    ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                                    : 'bg-white/5 text-gray-400 border border-white/10 hover:border-white/20'
                                )}
                              >
                                {time}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Selected Complaint Detail */}
            <AnimatePresence>
              {selectedComplaint && (
                <motion.div
                  initial={{ opacity: 0, x: 300 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 300 }}
                  className="absolute top-4 right-4 w-80 z-[1000]"
                >
                  <div className="glass-card p-5">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-sm font-semibold text-white">{selectedComplaint.title}</h3>
                      <button
                        onClick={() => setSelectedComplaint(null)}
                        className="p-1 hover:bg-white/10 rounded transition-colors"
                      >
                        <X className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>
                    <p className="text-xs text-gray-400 mb-3">{selectedComplaint.description}</p>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Category</span>
                        <span className="text-white">{selectedComplaint.category}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Severity</span>
                        <span className={cn('px-2 py-0.5 rounded-full', getSeverityColor(selectedComplaint.severity))}>
                          {selectedComplaint.severity}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Status</span>
                        <span className={cn('capitalize', getStatusColor(selectedComplaint.status))}>
                          {selectedComplaint.status.replace('_', ' ')}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Department</span>
                        <span className="text-white">{selectedComplaint.department || 'Unassigned'}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 z-[1000]">
              <div className="glass-card px-4 py-3">
                <p className="text-xs text-gray-500 mb-2 font-medium">Severity</p>
                <div className="space-y-1.5">
                  {[
                    { label: 'Low', color: 'bg-green-500' },
                    { label: 'Medium', color: 'bg-amber-500' },
                    { label: 'High', color: 'bg-orange-500' },
                    { label: 'Critical', color: 'bg-red-500' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2 text-xs text-gray-400">
                      <div className={`w-3 h-3 rounded-full ${item.color}`} />
                      {item.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function FallbackMap({ complaints }: { complaints: Complaint[] }) {
  return (
    <div className="w-full h-full min-h-[500px] flex items-center justify-center bg-surface-900">
      <div className="text-center max-w-md px-4">
        <div className="w-20 h-20 rounded-2xl bg-amber-500/20 mx-auto mb-6 flex items-center justify-center">
          <MapPin className="w-10 h-10 text-amber-400" />
        </div>
        <h3 className="text-xl font-display font-semibold text-white mb-2">Map Unavailable</h3>
        <p className="text-gray-400 text-sm mb-6">
          The interactive map tiles couldn't be loaded. Please check your internet connection or try again later.
        </p>

        {/* List View Fallback */}
        <div className="space-y-3 text-left max-h-[400px] overflow-y-auto">
          {complaints.map((complaint) => (
            <div key={complaint.id} className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-white">{complaint.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{complaint.category} • {complaint.location.address}</p>
                </div>
                <span className={cn(
                  'text-xs px-2 py-1 rounded-full capitalize shrink-0',
                  complaint.severity === 'critical' ? 'bg-red-500/20 text-red-400' :
                  complaint.severity === 'high' ? 'bg-orange-500/20 text-orange-400' :
                  complaint.severity === 'medium' ? 'bg-amber-500/20 text-amber-400' :
                  'bg-blue-500/20 text-blue-400'
                )}>
                  {complaint.severity}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
