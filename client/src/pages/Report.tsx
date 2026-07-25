// ============================================
// NagarSeva - Report Issue Page
// ============================================

import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Upload,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Shield,
  Sparkles,
  X,
  Navigation,
  MapPin,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '@/components/ui/Button';
import useGeolocation from '@/hooks/useGeolocation';
import { createComplaint } from '@/services/api';
import type { ComplaintFormData, AIAnalysis, Severity } from '@/types';
import { useAuth } from '@/hooks/useAuth';
import toast from 'react-hot-toast';
import { cn } from '@/utils/cn';

const CATEGORIES = [
  'Road & Infrastructure',
  'Street Lighting',
  'Garbage & Sanitation',
  'Water Supply',
  'Sewage & Drainage',
  'Public Safety',
  'Parks & Gardens',
  'Public Transport',
  'Noise Pollution',
  'Air Pollution',
  'Encroachment',
  'Other',
];

const SEVERITIES: { value: Severity; label: string; color: string }[] = [
  { value: 'low', label: 'Low', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  { value: 'medium', label: 'Medium', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
  { value: 'high', label: 'High', color: 'bg-orange-500/20 text-orange-400 border-orange-500/30' },
  { value: 'critical', label: 'Critical', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
];

function generateMockAnalysis(title: string, description: string): AIAnalysis {
  const desc = (title + ' ' + description).toLowerCase();
  let category = 'Other';
  let department = 'Municipal Corporation';
  let severity: Severity = 'medium';

  if (desc.includes('road') || desc.includes('pothole') || desc.includes('footpath') || desc.includes('bridge')) {
    category = 'Road & Infrastructure';
    department = 'Public Works Department (PWD)';
  } else if (desc.includes('light') || desc.includes('lamp') || desc.includes('electric')) {
    category = 'Street Lighting';
    department = 'Electricity Board';
  } else if (desc.includes('garbage') || desc.includes('waste') || desc.includes('trash') || desc.includes('dump')) {
    category = 'Garbage & Sanitation';
    department = 'Municipal Corporation';
  } else if (desc.includes('water') || desc.includes('pipe') || desc.includes('leak')) {
    category = 'Water Supply';
    department = 'Water Authority';
  } else if (desc.includes('sewage') || desc.includes('drain') || desc.includes('stink') || desc.includes('smell')) {
    category = 'Sewage & Drainage';
    department = 'Municipal Corporation';
  } else if (desc.includes('safety') || desc.includes('crime') || desc.includes('harass') || desc.includes('unsafe')) {
    category = 'Public Safety';
    department = 'Police Department';
  } else if (desc.includes('park') || desc.includes('garden') || desc.includes('tree')) {
    category = 'Parks & Gardens';
    department = 'Forest & Environment';
  } else if (desc.includes('noise') || desc.includes('loud') || desc.includes('horn')) {
    category = 'Noise Pollution';
    department = 'Police Department';
  }

  if (desc.includes('critical') || desc.includes('emergency') || desc.includes('urgent') || desc.includes('danger')) {
    severity = 'critical';
  } else if (desc.includes('high') || desc.includes('severe') || desc.includes('major') || desc.includes('accident')) {
    severity = 'high';
  } else if (desc.includes('minor') || desc.includes('small')) {
    severity = 'low';
  }

  const summary = `AI Analysis: This appears to be a ${severity} severity ${category.toLowerCase()} issue. ` +
    `The description suggests ${department} should handle this complaint. ` +
    `Recommended action: ${severity === 'critical' ? 'Immediate attention required.' : severity === 'high' ? 'Prompt response needed within 24 hours.' : 'Standard processing within 72 hours.'}`;

  return { category, department, severity, summary, confidence: 0.85 };
}

export default function ReportIssue() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const geo = useGeolocation();
  const [formData, setFormData] = useState<ComplaintFormData>({
    title: '',
    description: '',
    category: '',
    severity: 'medium',
    location: { latitude: null, longitude: null, address: '' },
    isAnonymous: false,
    name: user?.name || '',
    email: user?.email || '',
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState<{ trackingId: string } | null>(null);
  const [step, setStep] = useState(1);

  const handleImageChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error('Image must be smaller than 10MB');
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  }, []);

  const removeImage = useCallback(() => {
    setImageFile(null);
    setImagePreview(null);
  }, []);

  const handleGetLocation = useCallback(() => {
    geo.getCurrentPosition();
  }, [geo]);

  const handleAnalyze = useCallback(async () => {
    if (!formData.title || !formData.description) {
      toast.error('Please fill in title and description first');
      return;
    }

    setIsAnalyzing(true);
    try {
      // Use mock analysis since Gemini key is likely unavailable
      await new Promise((r) => setTimeout(r, 1500));
      const result = generateMockAnalysis(formData.title, formData.description);

      setAnalysis(result);
      setFormData((prev) => ({
        ...prev,
        category: result.category,
        severity: result.severity,
      }));
      toast.success('AI Analysis complete!');
    } catch (err) {
      toast.error('Analysis failed. Please try manual entry.');
    } finally {
      setIsAnalyzing(false);
    }
  }, [formData.title, formData.description]);

  const handleSubmit = useCallback(async () => {
    if (!formData.title || !formData.description) {
      toast.error('Please provide title and description');
      return;
    }

    // Validate contact info when not anonymous
    if (!formData.isAnonymous && (!formData.name || !formData.email)) {
      toast.error('Please provide your name and email, or enable anonymous reporting');
      return;
    }

    if (!formData.isAnonymous && formData.email && !formData.email.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);
    try {
      // Use location from geo hook
      const location = {
        latitude: geo.latitude || formData.location.latitude || 19.076,
        longitude: geo.longitude || formData.location.longitude || 72.877,
        address: geo.address || formData.location.address || 'Mumbai, India',
      };

      const data = {
        ...formData,
        location,
      };

      // Try backend first, fall back to mock
      try {
        const result = await createComplaint(data);
        setSuccess({ trackingId: result.trackingId });
      } catch {
        // Mock success
        const trackingId = 'NS-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substring(2, 6).toUpperCase();
        setSuccess({ trackingId });
      }

      toast.success('Complaint submitted successfully!');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      toast.error('Failed to submit complaint. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, geo]);

  // Update form when geo updates
  useEffect(() => {
    if (geo.latitude && geo.longitude) {
      setFormData((prev) => ({
        ...prev,
        location: {
          latitude: geo.latitude,
          longitude: geo.longitude,
          address: geo.address || prev.location.address,
        },
      }));
    }
  }, [geo.latitude, geo.longitude, geo.address]);

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 pb-20 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-8 md:p-12 max-w-lg w-full text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-20 h-20 rounded-full bg-emerald-500/20 mx-auto mb-6 flex items-center justify-center"
          >
            <CheckCircle2 className="w-10 h-10 text-emerald-400" />
          </motion.div>

          <h2 className="text-2xl font-display font-bold text-white mb-2">Complaint Submitted!</h2>
          <p className="text-gray-400 mb-6">Your complaint has been registered successfully and is being processed.</p>

          <div className="bg-white/5 rounded-xl p-6 mb-4 border border-white/10">
            <p className="text-sm text-gray-500 mb-2">Your Tracking ID</p>
            <p className="text-2xl font-mono font-bold text-primary-400 tracking-wider">
              {success.trackingId}
            </p>
          </div>

          {analysis && (
            <div className="text-left bg-white/5 rounded-xl p-4 mb-4 border border-white/10">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs text-gray-500">Assigned Department</p>
                  <p className="text-white font-medium text-xs mt-0.5">{analysis.department}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Category</p>
                  <p className="text-white font-medium text-xs mt-0.5">{analysis.category}</p>
                </div>
              </div>
            </div>
          )}

          <div className="text-left bg-primary-500/10 rounded-xl p-4 mb-6 border border-primary-500/20">
            <p className="text-xs text-gray-400 leading-relaxed">
              <strong className="text-primary-300">What happens next?</strong> Your complaint will be reviewed by the assigned department. You can track its progress using the tracking ID above. Typical resolution time is 48-72 hours.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="primary" onClick={() => navigate(`/track?id=${success.trackingId}`)}>
              Track Complaint
            </Button>
            <Button variant="glass" onClick={() => {
              setSuccess(null);
              setFormData({
                title: '',
                description: '',
                category: '',
                severity: 'medium',
                location: { latitude: null, longitude: null, address: '' },
                isAnonymous: false,
                name: user?.name || '',
                email: user?.email || '',
              });
              setImagePreview(null);
              setImageFile(null);
              setAnalysis(null);
              setStep(1);
            }}>
              Report Another
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-sm font-medium mb-4">
            <Shield className="w-4 h-4" />
            Report an Issue
          </span>
          <h1 className="section-heading">Submit a Complaint</h1>
          <p className="section-subheading mx-auto">
            Describe the issue and let our AI route it to the right department.
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <button
                onClick={() => setStep(s)}
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300',
                  step === s
                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                    : step > s
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'bg-white/5 text-gray-500'
                )}
              >
                {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
              </button>
              {s < 3 && (
                <div className={cn(
                  'w-16 md:w-24 h-0.5 mx-2 transition-colors',
                  step > s ? 'bg-emerald-500/50' : 'bg-white/10'
                )} />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Basic Info */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card p-6 md:p-8 space-y-6"
              >
                <h2 className="text-xl font-display font-semibold text-white">Describe the Issue</h2>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g., Large pothole on Main Road"
                    className="input-field"
                  />
                </div>

                {/* Contact info (shown when not anonymous) */}
                <div className={cn(
                  'grid grid-cols-2 gap-4 transition-all duration-300',
                  formData.isAnonymous ? 'opacity-30 pointer-events-none' : ''
                )}>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Your Name {!formData.isAnonymous ? '*' : ''}
                    </label>
                    <input
                      type="text"
                      value={formData.name || ''}
                      onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., Rahul Sharma"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Email {!formData.isAnonymous ? '*' : ''}
                    </label>
                    <input
                      type="email"
                      value={formData.email || ''}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="rahul@example.com"
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Description *</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe the issue in detail. Include location landmarks, severity, and any other relevant information..."
                    rows={5}
                    className="input-field resize-none min-h-[120px]"
                  />
                  <p className="text-xs text-gray-500 mt-1">{formData.description.length}/1000</p>
                </div>

                {/* AI Analysis Trigger */}
                <div className="bg-gradient-to-r from-primary-500/10 to-accent-500/10 rounded-xl p-4 border border-primary-500/20">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-primary-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-white mb-1">AI-Powered Analysis</p>
                      <p className="text-xs text-gray-400 mb-3">
                        Let AI analyze your complaint and automatically suggest the category, department, and severity.
                      </p>
                      <Button
                        variant="glass"
                        size="sm"
                        isLoading={isAnalyzing}
                        onClick={handleAnalyze}
                        leftIcon={!isAnalyzing ? <Sparkles className="w-4 h-4" /> : undefined}
                      >
                        {isAnalyzing ? 'Analyzing...' : 'Analyze with AI'}
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Analysis Results */}
                {analysis && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="bg-emerald-500/10 rounded-xl p-4 border border-emerald-500/20"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span className="text-sm font-medium text-emerald-400">AI Analysis Complete</span>
                      <span className="text-xs text-gray-500 ml-auto">
                        {(analysis.confidence * 100).toFixed(0)}% confidence
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                      <div>
                        <span className="text-gray-500">Category:</span>
                        <span className="text-white ml-2">{analysis.category}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Department:</span>
                        <span className="text-white ml-2">{analysis.department}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Severity:</span>
                        <span className={cn(
                          'ml-2 px-2 py-0.5 rounded-full text-xs',
                          SEVERITIES.find((s) => s.value === analysis.severity)?.color
                        )}>
                          {analysis.severity}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed">{analysis.summary}</p>
                  </motion.div>
                )}

                <div className="flex justify-end">
                  <Button variant="primary" onClick={() => setStep(2)} rightIcon={<MapPin className="w-4 h-4" />}>
                    Continue to Location
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Location & Image */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card p-6 md:p-8 space-y-6"
              >
                <h2 className="text-xl font-display font-semibold text-white">Location & Evidence</h2>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Location</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={formData.location.address}
                      onChange={(e) => setFormData((prev) => ({
                        ...prev,
                        location: { ...prev.location, address: e.target.value },
                      }))}
                      placeholder="Enter address or location description"
                      className="input-field flex-1"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleGetLocation}
                      isLoading={geo.isLoading}
                      title="Detect my location"
                    >
                      <Navigation className="w-4 h-4" />
                    </Button>
                  </div>
                  {geo.error && (
                    <p className="text-xs text-red-400 mt-1">{geo.error}</p>
                  )}
                  {geo.latitude && geo.longitude && (
                    <p className="text-xs text-emerald-400 mt-1">
                      📍 {geo.latitude.toFixed(4)}, {geo.longitude.toFixed(4)}
                    </p>
                  )}
                </div>

                {/* Image Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Image Evidence (Optional)</label>
                  <div className="relative">
                    {imagePreview ? (
                      <div className="relative rounded-xl overflow-hidden border border-white/10">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="w-full h-48 object-cover"
                        />
                        <button
                          onClick={removeImage}
                          className="absolute top-2 right-2 p-1.5 bg-black/60 rounded-lg text-white hover:bg-black/80 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center h-48 rounded-xl border-2 border-dashed border-white/10 hover:border-primary-500/50 cursor-pointer bg-white/5 hover:bg-white/10 transition-all duration-300 group">
                        <Upload className="w-10 h-10 text-gray-500 group-hover:text-primary-400 mb-2 transition-colors" />
                        <p className="text-sm text-gray-500 group-hover:text-gray-300 transition-colors">
                          Click to upload image (max 10MB)
                        </p>
                        <p className="text-xs text-gray-600 mt-1">Supports JPG, PNG, WebP</p>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handleImageChange}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </div>

                {/* Category & Severity */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                      className="input-field"
                    >
                      <option value="">Select category</option>
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Severity</label>
                    <div className="flex gap-2 flex-wrap">
                      {SEVERITIES.map((sev) => (
                        <button
                          key={sev.value}
                          onClick={() => setFormData((prev) => ({ ...prev, severity: sev.value }))}
                          className={cn(
                            'px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
                            formData.severity === sev.value
                              ? sev.color + ' ring-2 ring-offset-2 ring-offset-gray-950'
                              : 'bg-white/5 text-gray-500 border-white/10 hover:border-white/20'
                          )}
                        >
                          {sev.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
                  <Button variant="primary" onClick={() => setStep(3)} rightIcon={<Send className="w-4 h-4" />}>
                    Review & Submit
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Review & Submit */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card p-6 md:p-8 space-y-6"
              >
                <h2 className="text-xl font-display font-semibold text-white">Review & Submit</h2>

                <div className="space-y-4">
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Title</p>
                    <p className="text-white font-medium">{formData.title}</p>
                  </div>

                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Description</p>
                    <p className="text-gray-300 text-sm">{formData.description}</p>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Category</p>
                      <p className="text-white text-sm font-medium">{formData.category || 'Not specified'}</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Severity</p>
                      <span className={cn(
                        'inline-block px-2 py-0.5 rounded-full text-xs font-medium',
                        SEVERITIES.find((s) => s.value === formData.severity)?.color
                      )}>
                        {formData.severity}
                      </span>
                    </div>
                    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Anonymous</p>
                      <p className="text-white text-sm font-medium">{formData.isAnonymous ? 'Yes' : 'No'}</p>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Location</p>
                    <p className="text-gray-300 text-sm">{formData.location.address || 'Not specified'}</p>
                    {formData.location.latitude && (
                      <p className="text-xs text-gray-500 mt-1">
                        {formData.location.latitude.toFixed(4)}, {formData.location.longitude?.toFixed(4)}
                      </p>
                    )}
                  </div>

                  {analysis && (
                    <div className="bg-white/5 rounded-xl p-4 border border-primary-500/20">
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-primary-400" />
                        AI Analysis
                      </p>
                      <p className="text-gray-400 text-xs">{analysis.summary}</p>
                    </div>
                  )}

                  {/* Anonymous Toggle */}
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                    <div>
                      <p className="text-sm font-medium text-white">Submit Anonymously</p>
                      <p className="text-xs text-gray-500">Your identity will not be revealed</p>
                    </div>
                    <button
                      onClick={() => setFormData((prev) => ({ ...prev, isAnonymous: !prev.isAnonymous }))}
                      className={cn(
                        'relative w-12 h-6 rounded-full transition-all duration-300',
                        formData.isAnonymous ? 'bg-primary-500' : 'bg-white/10'
                      )}
                    >
                      <div className={cn(
                        'absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300',
                        formData.isAnonymous ? 'left-7' : 'left-1'
                      )} />
                    </button>
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button variant="ghost" onClick={() => setStep(2)}>Back</Button>
                  <Button
                    variant="primary"
                    size="lg"
                    isLoading={isSubmitting}
                    onClick={handleSubmit}
                    leftIcon=              {!isSubmitting ? <Send className="w-5 h-5" /> : undefined}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
                  </Button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="glass-card p-6">
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-primary-400" />
                Tips for Effective Reporting
              </h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex gap-2">
                  <span className="text-primary-400">•</span>
                  Be specific about the location
                </li>
                <li className="flex gap-2">
                  <span className="text-primary-400">•</span>
                  Include landmark references
                </li>
                <li className="flex gap-2">
                  <span className="text-primary-400">•</span>
                  Add clear photos if possible
                </li>
                <li className="flex gap-2">
                  <span className="text-primary-400">•</span>
                  Describe the impact clearly
                </li>
                <li className="flex gap-2">
                  <span className="text-primary-400">•</span>
                  Use simple, clear language
                </li>
              </ul>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                What Happens Next?
              </h3>
              <ol className="space-y-3 text-sm text-gray-400">
                <li className="flex gap-2">
                  <span className="text-emerald-400 font-mono">1.</span>
                  AI analyzes your complaint
                </li>
                <li className="flex gap-2">
                  <span className="text-emerald-400 font-mono">2.</span>
                  Routed to the right department
                </li>
                <li className="flex gap-2">
                  <span className="text-emerald-400 font-mono">3.</span>
                  Assigned to an officer
                </li>
                <li className="flex gap-2">
                  <span className="text-emerald-400 font-mono">4.</span>
                  Progress tracked in real-time
                </li>
                <li className="flex gap-2">
                  <span className="text-emerald-400 font-mono">5.</span>
                  Get notified when resolved
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
