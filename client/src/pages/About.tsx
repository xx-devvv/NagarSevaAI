// ============================================
// NagarSeva - About Page
// ============================================

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Shield,
  Target,
  Heart,
  Lightbulb,
  Users,
  Globe,
  Cpu,
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  Github,
  Twitter,
  Linkedin,
} from 'lucide-react';
import Button from '@/components/ui/Button';

const values = [
  {
    icon: Target,
    title: 'Transparency',
    description: 'Every complaint is tracked from submission to resolution with complete visibility.',
    color: 'from-primary-500 to-indigo-500',
  },
  {
    icon: Heart,
    title: 'Citizen First',
    description: 'Built for citizens, by citizens. Your voice drives our innovation.',
    color: 'from-red-500 to-pink-500',
  },
  {
    icon: Lightbulb,
    title: 'AI Innovation',
    description: 'Cutting-edge AI to classify, route, and resolve issues faster than ever.',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: Globe,
    title: 'Community Driven',
    description: 'A platform powered by community participation and collective action.',
    color: 'from-emerald-500 to-teal-500',
  },
];

const team = [
  { name: 'Dr. Priya Patel', role: 'Project Lead', dept: 'Smart City Initiative', avatar: 'PP' },
  { name: 'Arun Kumar', role: 'AI/ML Engineer', dept: 'Technology Division', avatar: 'AK' },
  { name: 'Sneha Reddy', role: 'Full Stack Developer', dept: 'Engineering', avatar: 'SR' },
  { name: 'Vikram Singh', role: 'Urban Planner', dept: 'Municipal Corporation', avatar: 'VS' },
];

const techStack = [
  { name: 'React + TypeScript', desc: 'Modern frontend framework', category: 'Frontend' },
  { name: 'FastAPI (Python)', desc: 'High-performance backend API', category: 'Backend' },
  { name: 'TailwindCSS', desc: 'Utility-first styling', category: 'Frontend' },
  { name: 'SQLite', desc: 'Lightweight persistent storage', category: 'Database' },
  { name: 'AI Analysis (Mock)', desc: 'Keyword-based complaint analysis', category: 'AI/ML' },
  { name: 'Leaflet + OpenStreetMap', desc: 'Interactive maps', category: 'Maps' },
  { name: 'Demo Auth', desc: 'Local state authentication', category: 'Services' },
  { name: 'Recharts', desc: 'Interactive data visualization', category: 'Frontend' },
];

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500/10 rounded-full blur-[128px]" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-600 mx-auto mb-6 flex items-center justify-center shadow-lg">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <h1 className="section-heading mb-4">
              About <span className="gradient-text">NagarSeva</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
              NagarSeva is an AI-powered civic grievance and community safety platform 
              that empowers citizens to report issues and track them to resolution — 
              making every street safer, together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 lg:py-24 border-y border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-sm font-medium mb-4">
              Our Mission
            </span>
            <h2 className="section-heading mb-6">
              Bridging Citizens and <span className="gradient-text">Government</span>
            </h2>
            <p className="text-gray-400 leading-relaxed max-w-3xl mx-auto">
              We believe that every citizen deserves a voice in shaping their city. 
              NagarSeva leverages artificial intelligence to break down bureaucratic barriers, 
              ensuring that every complaint is heard, categorized correctly, routed to the right 
              department, and tracked until resolved. Our platform brings transparency, 
              efficiency, and accountability to civic grievance redressal.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="section-heading mb-4">Our Values</h2>
            <p className="section-subheading mx-auto">
              The principles that guide everything we build.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card-hover p-6 lg:p-8 text-center"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${value.color} p-[1px] mx-auto mb-5`}>
                  <div className="w-full h-full rounded-2xl bg-gray-950 flex items-center justify-center">
                    <value.icon className="w-7 h-7 text-white" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 lg:py-24 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-300 text-sm font-medium mb-4">
              <Cpu className="w-4 h-4" />
              Technology Stack
            </div>
            <h2 className="section-heading mb-4">Built With Modern Tech</h2>
            <p className="section-subheading mx-auto">
              Powered by cutting-edge AI and scalable infrastructure.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {techStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="glass-card-hover p-5"
              >
                <span className="text-[10px] uppercase tracking-widest text-primary-400/60 font-mono mb-2 block">
                  {tech.category}
                </span>
                <h3 className="text-sm font-semibold text-white mb-1">{tech.name}</h3>
                <p className="text-xs text-gray-500">{tech.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="section-heading mb-4">Meet the Team</h2>
            <p className="section-subheading mx-auto">
              Dedicated to making civic engagement seamless and effective.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card-hover p-6 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-accent-600 mx-auto mb-4 flex items-center justify-center text-lg font-bold text-white">
                  {member.avatar}
                </div>
                <h3 className="text-base font-semibold text-white mb-1">{member.name}</h3>
                <p className="text-sm text-primary-400 mb-1">{member.role}</p>
                <p className="text-xs text-gray-500">{member.dept}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 lg:py-24 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center">
            <h2 className="section-heading mb-4">Get In Touch</h2>
            <p className="text-gray-400 mb-10 max-w-xl mx-auto">
              Have questions or suggestions? We'd love to hear from you.
            </p>

            <div className="grid sm:grid-cols-3 gap-6 mb-10">
              <div className="glass-card p-5 text-center">
                <Mail className="w-6 h-6 text-primary-400 mx-auto mb-3" />
                <p className="text-sm font-medium text-white">Email</p>
                <p className="text-xs text-gray-500 mt-1">support@nagarseva.gov.in</p>
              </div>
              <div className="glass-card p-5 text-center">
                <Phone className="w-6 h-6 text-primary-400 mx-auto mb-3" />
                <p className="text-sm font-medium text-white">Helpline</p>
                <p className="text-xs text-gray-500 mt-1">1800-NAGAR-SEVA</p>
              </div>
              <div className="glass-card p-5 text-center">
                <MapPin className="w-6 h-6 text-primary-400 mx-auto mb-3" />
                <p className="text-sm font-medium text-white">Office</p>
                <p className="text-xs text-gray-500 mt-1">New Delhi, India</p>
              </div>
            </div>

            <Link to="/report">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Report an Issue
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
