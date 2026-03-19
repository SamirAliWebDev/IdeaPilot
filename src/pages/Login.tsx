import { motion } from 'framer-motion';
import { Sparkles, Mail, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { signInWithEmail, signInWithGoogle, signInWithGithub, loading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [githubLoading, setGithubLoading] = useState(false);

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await signInWithEmail(email, password);
      navigate('/dashboard/validate');
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'message' in err) {
        setError((err as { message: string }).message || 'Failed to sign in');
      } else {
        setError('Failed to sign in');
      }
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setGoogleLoading(true);
    try {
      await signInWithGoogle();
      // If using redirect, navigation will happen automatically after redirect
      // If using popup successfully, navigate manually
      navigate('/dashboard/validate');
    } catch (err: unknown) {
      console.error('Google sign in error:', err);
      if (err && typeof err === 'object' && 'code' in err) {
        const error = err as { code: string; message?: string };
        if (error.code === 'auth/popup-blocked') {
          setError('Popup was blocked. Please allow popups for this site or try again.');
        } else {
          setError(error.message || 'Failed to sign in with Google');
        }
      } else {
        setError('Failed to sign in with Google');
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleGithubSignIn = async () => {
    setError(null);
    setGithubLoading(true);
    try {
      await signInWithGithub();
      navigate('/dashboard/validate');
    } catch (err: unknown) {
      console.error('GitHub sign in error:', err);
      if (err && typeof err === 'object' && 'code' in err) {
        const error = err as { code: string; message?: string };
        if (error.code === 'auth/popup-blocked') {
          setError('Popup was blocked. Please allow popups for this site or try again.');
        } else {
          setError(error.message || 'Failed to sign in with GitHub');
        }
      } else {
        setError('Failed to sign in with GitHub');
      }
    } finally {
      setGithubLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#222831] flex items-center justify-center px-4 py-12">
      {/* Background decorative elements */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#948979]/10 rounded-full blur-3xl"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#DFD0B8]/5 rounded-full blur-3xl"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
      />

      <motion.div 
        className="relative z-10 w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Login Card */}
        <div className="bg-[#393e46]/80 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-[#948979]/20">
          {/* Logo and Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#DFD0B8] rounded-full mb-4 shadow-lg">
              <Sparkles className="h-8 w-8 text-[#222831]" />
            </div>
            <h1 className="text-3xl font-bold text-[#DFD0B8] mb-2">Welcome Back</h1>
            <p className="text-[#948979]">Sign in to continue your journey</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-xl text-red-400 text-sm text-center">
              {error}
            </div>
          )}

          {/* Login Form */}
          <form className="space-y-6" onSubmit={handleEmailSignIn}>
            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium text-[#DFD0B8] mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#948979]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  disabled={loading}
                  className="w-full pl-12 pr-4 py-4 bg-[#222831] border border-[#948979]/30 rounded-xl text-[#DFD0B8] placeholder-[#948979] focus:outline-none focus:border-[#DFD0B8] focus:ring-2 focus:ring-[#DFD0B8]/20 transition-all disabled:opacity-50"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-medium text-[#DFD0B8] mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#948979]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  disabled={loading}
                  className="w-full pl-12 pr-12 py-4 bg-[#222831] border border-[#948979]/30 rounded-xl text-[#DFD0B8] placeholder-[#948979] focus:outline-none focus:border-[#DFD0B8] focus:ring-2 focus:ring-[#DFD0B8]/20 transition-all disabled:opacity-50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#948979] hover:text-[#DFD0B8]"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Remember me & Forgot password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-[#948979]/30 bg-[#222831] text-[#DFD0B8] focus:ring-[#DFD0B8] cursor-pointer"
                />
                <span className="text-sm text-[#948979]">Remember me</span>
              </label>
              <a href="#" className="text-sm text-[#DFD0B8] hover:text-white transition-colors">
                Forgot password?
              </a>
            </div>

            {/* Sign In Button */}
            <motion.button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-[#DFD0B8] text-[#222831] font-semibold rounded-xl text-lg hover:bg-[#E8DCC8] transition-all duration-300 hover:shadow-xl hover:shadow-[#DFD0B8]/40 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </motion.button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-[#948979]/30"></div>
            <span className="text-[#948979] text-sm">or continue with</span>
            <div className="flex-1 h-px bg-[#948979]/30"></div>
          </div>

          {/* Social Login */}
          <div className="flex gap-4">
            <motion.button
              onClick={handleGoogleSignIn}
              disabled={googleLoading || githubLoading}
              className="flex-1 py-3 bg-[#222831] border border-[#948979]/30 rounded-xl text-[#DFD0B8] hover:bg-[#393e46] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              whileHover={{ scale: googleLoading || githubLoading ? 1 : 1.02 }}
              whileTap={{ scale: googleLoading || githubLoading ? 1 : 0.98 }}
            >
              {googleLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Google'
              )}
            </motion.button>
            <motion.button
              onClick={handleGithubSignIn}
              disabled={googleLoading || githubLoading}
              className="flex-1 py-3 bg-[#222831] border border-[#948979]/30 rounded-xl text-[#DFD0B8] hover:bg-[#393e46] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              whileHover={{ scale: googleLoading || githubLoading ? 1 : 1.02 }}
              whileTap={{ scale: googleLoading || githubLoading ? 1 : 0.98 }}
            >
              {githubLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                'GitHub'
              )}
            </motion.button>
          </div>

          {/* Sign up link */}
          <p className="text-center mt-6 text-[#948979]">
            Don't have an account?{' '}
            <Link to="/signup" className="text-[#DFD0B8] hover:text-white transition-colors font-medium">
              Sign up
            </Link>
          </p>
        </div>

        {/* Back to home */}
        <div className="text-center mt-6">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-[#948979] hover:text-[#DFD0B8] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to home
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;