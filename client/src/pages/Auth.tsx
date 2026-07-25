// ============================================
// NagarSeva - Authentication Page
// ============================================

import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Loader2,
  ArrowRight,
  Building2,
  Users,
  LogIn,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/utils/cn';
import toast from 'react-hot-toast';

export default function Auth() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register, loginAsDemo } = useAuth();
  const isLogin = location.pathname === '/auth/login';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (isLogin) {
        await login(email, password);
        toast.success('Welcome back!');
      } else {
        if (!name.trim()) {
          toast.error('Please enter your name');
          setIsLoading(false);
          return;
        }
        await register(email, password, name, 'citizen');
        toast.success('Account created successfully!');
      }
      navigate('/');
    } catch (err: any) {
      toast.error(err.message || 'Authentication failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async (role: 'citizen' | 'authority') => {
    setIsLoading(true);
    try {
      loginAsDemo(role);
      toast.success(`Logged in as ${role}`);
      navigate('/');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-950/30 via-gray-950 to-gray-950" />
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-[128px]" />

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <Link to="/" className="inline-flex items-center gap-2 group mb-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center shadow-lg shadow-primary-500/25 group-hover:scale-110 transition-transform">
              <Shield className="w-7 h-7 text-white" />
            </div>
          </Link>
          <h1 className="text-2xl font-display font-bold text-white">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-gray-400 mt-1">
            {isLogin ? 'Sign in to track your complaints' : 'Join the community safety network'}
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={isLogin ? 'login' : 'register'}
            initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="glass-card p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                {!isLogin && (
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="input-field pl-11"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="input-field pl-11"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="input-field pl-11 pr-11"
                      required
                      minLength={6}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  isLoading={isLoading}
                  leftIcon={!isLoading ? <LogIn className="w-5 h-5" /> : undefined}
                >
                  {isLoading ? 'Please wait...' : isLogin ? 'Sign In' : 'Create Account'}
                </Button>
              </form>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-gray-950 px-4 text-gray-500">or continue with demo</span>
                </div>
              </div>

              {/* Demo Login Buttons */}
              <div className="space-y-3">
                <button
                  onClick={() => handleDemoLogin('citizen')}
                  disabled={isLoading}
                  className={cn(
                    'w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border border-white/10 text-gray-300 font-medium text-sm hover:bg-white/5 hover:border-primary-500/30 transition-all group',
                    isLoading && 'opacity-50 cursor-not-allowed'
                  )}
                >
                  <Users className="w-5 h-5 text-primary-400 group-hover:scale-110 transition-transform" />
                  Continue as Citizen (Demo)
                  <ArrowRight className="w-4 h-4 ml-auto text-gray-600 group-hover:text-primary-400 transition-colors" />
                </button>
                <button
                  onClick={() => handleDemoLogin('authority')}
                  disabled={isLoading}
                  className={cn(
                    'w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border border-white/10 text-gray-300 font-medium text-sm hover:bg-white/5 hover:border-emerald-500/30 transition-all group',
                    isLoading && 'opacity-50 cursor-not-allowed'
                  )}
                >
                  <Building2 className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
                  Continue as Authority (Demo)
                  <ArrowRight className="w-4 h-4 ml-auto text-gray-600 group-hover:text-emerald-400 transition-colors" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Toggle */}
        <p className="text-center mt-6 text-sm text-gray-500">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
          <Link
            to={isLogin ? '/auth/register' : '/auth/login'}
            className="text-primary-400 hover:text-primary-300 font-medium transition-colors"
          >
            {isLogin ? 'Create one' : 'Sign in'}
          </Link>
        </p>
      </div>
    </div>
  );
}
