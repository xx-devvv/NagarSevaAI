// ============================================
// NagarSeva - Landing Page
// ============================================

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Shield,
  MapPin,
  FileText,
  BarChart3,
  Camera,
  Globe,
  Bell,
  Users,
  ArrowRight,
  Star,
  Clock,
  Building2,
  ChevronRight,
  Search,
} from 'lucide-react';
import Button from '@/components/ui/Button';

const features = [
  {
    icon: Camera,
    title: 'AI-Powered Reporting',
    description: 'Snap a photo and let AI classify, categorize, and route your issue to the right department automatically.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: MapPin,
    title: 'Interactive Safety Map',
    description: 'Explore heatmaps of civic issues filtered by time, category, and severity to stay informed.',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Building2,
    title: 'Smart Department Routing',
    description: 'AI identifies the correct government department and routes complaints for faster resolution.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Bell,
    title: 'Real-Time Tracking',
    description: 'Track your complaint from submission to resolution with live status updates and notifications.',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: Globe,
    title: 'Community Safety Network',
    description: 'Join a community-driven platform making neighborhoods safer through collective reporting.',
    color: 'from-primary-500 to-indigo-500',
  },
  {
    icon: BarChart3,
    title: 'Public Analytics Dashboard',
    description: 'View civic performance metrics, resolution times, and department efficiency in real-time.',
    color: 'from-rose-500 to-red-500',
  },
];

const stats = [
  { value: '247+', label: 'Complaints Resolved', icon: FileText },
  { value: '12+', label: 'Cities Covered', icon: Globe },
  { value: '48h', label: 'Avg. Resolution Time', icon: Clock },
  { value: '4.8', label: 'User Rating', icon: Star },
];

const howItWorks = [
  {
    step: '01',
    title: 'Report an Issue',
    description: 'Take a photo or describe the problem. Our AI analyzes and categorizes it instantly.',
    icon: Camera,
  },
  {
    step: '02',
    title: 'AI Routes & Assigns',
    description: 'AI identifies the right department, estimates severity, and assigns a tracking ID.',
    icon: Search,
  },
  {
    step: '03',
    title: 'Track Progress',
    description: 'Follow your complaint through submission, assignment, progress, and resolution.',
    icon: BarChart3,
  },
  {
    step: '04',
    title: 'Community Impact',
    description: 'See resolved issues on the map and contribute to making your neighborhood safer.',
    icon: Users,
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6 },
};

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary-950/50 via-gray-950 to-gray-950" />
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/15 rounded-full blur-[128px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[100px]" />

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-32 right-16 w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-white/10 backdrop-blur-sm hidden lg:flex items-center justify-center"
        >
          <Shield className="w-10 h-10 text-primary-400/60" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-32 left-16 w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-white/10 backdrop-blur-sm hidden lg:flex items-center justify-center"
        >
          <MapPin className="w-8 h-8 text-emerald-400/60" />
        </motion.div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-sm font-medium mb-8"
              >
                <Shield className="w-4 h-4" />
                <span>AI-Powered Civic Platform</span>
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold leading-tight mb-6">
                <span className="text-white">Make Your </span>
                <span className="gradient-text">Voice</span>
                <br />
                <span className="text-white">Shape the City</span>
              </h1>

              <p className="text-lg sm:text-xl text-gray-400 leading-relaxed mb-8 max-w-xl">
                Report civic issues in seconds. AI classifies, routes, and tracks complaints 
                to the right authority. Transparent, fast, and built for every citizen.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/report">
                  <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                    Report an Issue
                  </Button>
                </Link>
                <Link to="/safety-map">
                  <Button variant="glass" size="lg">
                    Explore Safety Map
                  </Button>
                </Link>
              </div>

              <div className="flex items-center gap-6 mt-10 pt-8 border-t border-white/5">
                <div className="flex -space-x-2">
                  {['RS', 'AD', 'VS', 'PS'].map((initials, i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-600 border-2 border-gray-950 flex items-center justify-center text-[10px] font-bold text-white shadow-lg"
                      title={['Rahul S.', 'Anita D.', 'Vikram S.', 'Priya P.'][i]}
                    >
                      {initials}
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full bg-white/10 border-2 border-gray-950 flex items-center justify-center text-xs text-gray-400 font-medium">
                    +500
                  </div>
                </div>
                <div className="text-sm text-gray-400">
                  <span className="text-white font-semibold">500+</span> active citizens
                </div>
              </div>
            </motion.div>

            {/* Right - Hero Visual */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block relative"
            >
              <div className="relative">
                {/* Main Card */}
                <div className="glass-card p-8 relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="ml-2 text-xs text-gray-500 font-mono">nagarseva/dashboard</span>
                  </div>

                  {/* Mini Stats Cards */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                      <p className="text-2xl font-bold text-emerald-400">247</p>
                      <p className="text-xs text-gray-500">Complaints Today</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                      <p className="text-2xl font-bold text-primary-400">89%</p>
                      <p className="text-xs text-gray-500">Satisfaction Rate</p>
                    </div>
                  </div>

                  {/* Mini Map */}
                  <div className="bg-surface-800 rounded-xl h-32 mb-6 flex items-center justify-center border border-white/5 relative overflow-hidden">
                    {/* Grid dots pattern to suggest a map */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="w-full h-full" style={{
                        backgroundImage: 'radial-gradient(circle, rgba(99,102,241,0.4) 1px, transparent 1px)',
                        backgroundSize: '16px 16px',
                      }} />
                    </div>
                    {/* Marker dots */}
                    <div className="absolute top-3 left-4 w-2 h-2 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/50" />
                    <div className="absolute top-6 right-8 w-2.5 h-2.5 rounded-full bg-red-400 shadow-lg shadow-red-400/50" />
                    <div className="absolute bottom-5 left-8 w-2 h-2 rounded-full bg-amber-400 shadow-lg shadow-amber-400/50" />
                    <div className="absolute bottom-8 right-12 w-3 h-3 rounded-full bg-primary-400 shadow-lg shadow-primary-400/50 animate-pulse" />
                    <div className="absolute top-8 left-1/2 w-2 h-2 rounded-full bg-orange-400 shadow-lg shadow-orange-400/50" />
                    <div className="text-center relative">
                      <MapPin className="w-8 h-8 text-primary-400 mx-auto mb-1" />
                      <p className="text-xs text-gray-500">Live Safety Map</p>
                    </div>
                  </div>

                  {/* Recent Complaints */}
                  <div className="space-y-3">
                    {[
                      { label: 'Road Repair', dept: 'PWD', status: 'In Progress' },
                      { label: 'Street Light', dept: 'Electricity Board', status: 'Assigned' },
                      { label: 'Garbage Collection', dept: 'Municipal Corp.', status: 'Resolved' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                        <div>
                          <p className="text-sm text-white">{item.label}</p>
                          <p className="text-xs text-gray-500">{item.dept}</p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          item.status === 'Resolved' ? 'bg-emerald-500/20 text-emerald-400' :
                          item.status === 'In Progress' ? 'bg-primary-500/20 text-primary-400' :
                          'bg-amber-500/20 text-amber-400'
                        }`}>
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-32 h-32 bg-gradient-to-br from-primary-500/30 to-accent-500/30 rounded-full blur-2xl" />
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-gradient-to-br from-emerald-500/30 to-teal-500/30 rounded-full blur-2xl" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronRight className="w-6 h-6 text-gray-500 rotate-90" />
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section className="relative py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                {...fadeInUp}
                className="text-center"
              >
                <stat.icon className="w-6 h-6 text-primary-400 mx-auto mb-3" />
                <p className="text-3xl md:text-4xl font-display font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-sm font-medium mb-4">
              Simple Process
            </span>
            <h2 className="section-heading">How It Works</h2>
            <p className="section-subheading mx-auto">
              From reporting to resolution in four simple steps. No bureaucracy, just results.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {howItWorks.map((item) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: parseInt(item.step) * 0.1 }}
                className="glass-card-hover p-6 lg:p-8 relative group"
              >
                <span className="text-5xl lg:text-6xl font-display font-bold text-white/5 absolute top-4 right-4">
                  {item.step}
                </span>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-white/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-7 h-7 text-primary-400" />
                </div>
                <h3 className="text-lg font-display font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative py-24 lg:py-32 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-300 text-sm font-medium mb-4">
              Powerful Features
            </span>
            <h2 className="section-heading">Built for Citizens, Powered by AI</h2>
            <p className="section-subheading mx-auto">
              Everything you need to report, track, and resolve civic issues in one platform.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card-hover p-6 lg:p-8 group"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} p-[1px] mb-5`}>
                  <div className="w-full h-full rounded-2xl bg-gray-950 flex items-center justify-center">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-950/20 to-gray-950" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeInUp}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm font-medium mb-4">
              Get Started Today
            </span>
            <h2 className="section-heading mb-4">
              Ready to Make Your <span className="gradient-text">Community Safer</span>?
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10">
              Join hundreds of citizens who are already using NagarSeva to report issues, 
              track progress, and improve their neighborhoods.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/report">
                <Button variant="primary" size="xl" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Report an Issue
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="glass" size="xl">
                  Learn More
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
