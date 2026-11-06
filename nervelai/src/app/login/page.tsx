'use client';

import React, { useState, useCallback, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Phone,
  ChevronDown,
  X,
  Loader2,
  Cpu,
  Wifi,
  Zap,
  CircuitBoard,
  Check,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

/* ─────────────────────────── SVG Icons ─────────────────────────── */

function GoogleIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 0 0 1 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

function LinkedInIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/* ─────────────── Password Strength ─────────────── */

function getPasswordStrength(password: string): { label: string; color: string; width: string; score: number } {
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return { label: 'Weak', color: 'bg-red-500', width: 'w-1/4', score };
  if (score <= 3) return { label: 'Medium', color: 'bg-amber-500', width: 'w-2/4', score };
  return { label: 'Strong', color: 'bg-emerald-500', width: 'w-full', score };
}

/* ─────────────── Country codes ─────────────── */

const COUNTRY_CODES = [
  { code: '+91', country: 'IN', flag: '🇮🇳' },
  { code: '+1', country: 'US', flag: '🇺🇸' },
  { code: '+44', country: 'GB', flag: '🇬🇧' },
  { code: '+61', country: 'AU', flag: '🇦🇺' },
  { code: '+49', country: 'DE', flag: '🇩🇪' },
  { code: '+33', country: 'FR', flag: '🇫🇷' },
  { code: '+81', country: 'JP', flag: '🇯🇵' },
  { code: '+86', country: 'CN', flag: '🇨🇳' },
  { code: '+971', country: 'AE', flag: '🇦🇪' },
  { code: '+65', country: 'SG', flag: '🇸🇬' },
];

/* ─────────────── Floating Shapes (left panel) ─────────────── */

function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated grid lines */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.07]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="loginGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#93C5FD" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#loginGrid)" />
      </svg>

      {/* Floating circuit nodes */}
      {[
        { top: '12%', left: '15%', delay: 0, size: 60 },
        { top: '30%', left: '70%', delay: 1.5, size: 44 },
        { top: '55%', left: '25%', delay: 0.8, size: 52 },
        { top: '75%', left: '60%', delay: 2.2, size: 40 },
        { top: '20%', left: '50%', delay: 3, size: 36 },
        { top: '65%', left: '80%', delay: 1, size: 48 },
      ].map((item, i) => (
        <motion.div
          key={i}
          className="absolute flex items-center justify-center rounded-xl border border-nervel-400/20 bg-nervel-500/5 backdrop-blur-sm"
          style={{ top: item.top, left: item.left, width: item.size, height: item.size }}
          animate={{ y: [0, -14, 0], rotate: [0, 6, -6, 0], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 5 + i, repeat: Infinity, delay: item.delay, ease: 'easeInOut' }}
        >
          {i % 4 === 0 && <Cpu className="w-5 h-5 text-nervel-400/60" />}
          {i % 4 === 1 && <Wifi className="w-5 h-5 text-nervel-400/60" />}
          {i % 4 === 2 && <Zap className="w-5 h-5 text-nervel-400/60" />}
          {i % 4 === 3 && <CircuitBoard className="w-5 h-5 text-nervel-400/60" />}
        </motion.div>
      ))}

      {/* Animated connection lines (SVG) */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <motion.line
          x1="15%" y1="15%" x2="50%" y2="22%"
          stroke="rgba(59,130,246,0.15)" strokeWidth="1" strokeDasharray="6 4"
          animate={{ strokeDashoffset: [0, -40] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
        <motion.line
          x1="70%" y1="32%" x2="25%" y2="57%"
          stroke="rgba(59,130,246,0.12)" strokeWidth="1" strokeDasharray="6 4"
          animate={{ strokeDashoffset: [0, -40] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear', delay: 1 }}
        />
        <motion.line
          x1="50%" y1="22%" x2="60%" y2="77%"
          stroke="rgba(59,130,246,0.1)" strokeWidth="1" strokeDasharray="6 4"
          animate={{ strokeDashoffset: [0, -40] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'linear', delay: 0.5 }}
        />
        {/* Glowing data pulse circle */}
        <motion.circle
          cx="50%" cy="50%" r="3"
          fill="#3B82F6"
          animate={{ cx: ['15%', '50%', '60%', '80%'], cy: ['15%', '22%', '77%', '62%'], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>

      {/* Glowing orbs */}
      <motion.div
        className="absolute w-72 h-72 rounded-full bg-nervel-500/10 blur-3xl"
        style={{ top: '20%', left: '10%' }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-56 h-56 rounded-full bg-purple-500/8 blur-3xl"
        style={{ bottom: '15%', right: '10%' }}
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
    </div>
  );
}

/* ─────────────── Phone Login Modal ─────────────── */

function PhoneLoginModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: (phone: string) => void }) {
  const [countryIdx, setCountryIdx] = useState(0);
  const [phone, setPhone] = useState('');
  const [showCountries, setShowCountries] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState('');
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleSendOtp = async () => {
    if (phone.length < 7) {
      setError('Please enter a valid phone number');
      return;
    }
    setError('');
    setSending(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSending(false);
    setOtpSent(true);
    setTimeout(() => otpRefs.current[0]?.focus(), 100);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    if (value && !/^\d$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length !== 6) {
      setError('Please enter the complete 6-digit OTP');
      return;
    }
    setError('');
    setVerifying(true);
    await new Promise((r) => setTimeout(r, 1200));
    setVerifying(false);
    onSuccess(`${COUNTRY_CODES[countryIdx].code}${phone}`);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-8"
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 30 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-14 h-14 mx-auto mb-3 bg-nervel-50 rounded-2xl flex items-center justify-center">
            <Phone className="w-7 h-7 text-nervel-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Phone Login</h3>
          <p className="text-sm text-gray-500 mt-1">
            {otpSent ? 'Enter the OTP sent to your phone' : 'We\'ll send you a one-time password'}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!otpSent ? (
            <motion.div key="phone-input" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <div className="flex gap-2">
                {/* Country code selector */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowCountries(!showCountries)}
                    className="flex items-center gap-1 h-12 px-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-100 transition-colors min-w-[90px]"
                  >
                    <span>{COUNTRY_CODES[countryIdx].flag}</span>
                    <span>{COUNTRY_CODES[countryIdx].code}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                  </button>
                  <AnimatePresence>
                    {showCountries && (
                      <motion.div
                        className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-xl shadow-xl z-10 max-h-48 overflow-y-auto"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                      >
                        {COUNTRY_CODES.map((cc, idx) => (
                          <button
                            key={cc.code}
                            className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-nervel-50 transition-colors first:rounded-t-xl last:rounded-b-xl"
                            onClick={() => {
                              setCountryIdx(idx);
                              setShowCountries(false);
                            }}
                          >
                            <span>{cc.flag}</span>
                            <span className="font-medium">{cc.code}</span>
                            <span className="text-gray-400">{cc.country}</span>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <input
                  type="tel"
                  placeholder="Phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  className="flex-1 h-12 px-4 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-nervel-500/30 focus:border-nervel-500 transition-all"
                />
              </div>
              {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
              <button
                onClick={handleSendOtp}
                disabled={sending}
                className="w-full mt-5 h-12 bg-nervel-600 text-white rounded-xl font-semibold text-sm hover:bg-nervel-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                {sending ? 'Sending OTP...' : 'Send OTP'}
              </button>
            </motion.div>
          ) : (
            <motion.div key="otp-input" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <label className="block text-sm font-medium text-gray-700 mb-3 text-center">Enter OTP</label>
              <div className="flex justify-center gap-2.5 mb-2">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => { otpRefs.current[idx] = el; }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    className="w-12 h-14 text-center text-xl font-bold bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nervel-500/30 focus:border-nervel-500 transition-all"
                  />
                ))}
              </div>
              <p className="text-xs text-gray-400 text-center mb-4">
                Sent to {COUNTRY_CODES[countryIdx].flag} {COUNTRY_CODES[countryIdx].code} {phone}
              </p>
              {error && <p className="text-red-500 text-xs text-center mb-3">{error}</p>}
              <button
                onClick={handleVerify}
                disabled={verifying}
                className="w-full h-12 bg-nervel-600 text-white rounded-xl font-semibold text-sm hover:bg-nervel-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {verifying ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                {verifying ? 'Verifying...' : 'Verify & Login'}
              </button>
              <button
                onClick={() => { setOtpSent(false); setOtp(['', '', '', '', '', '']); setError(''); }}
                className="w-full mt-2 h-10 text-sm text-gray-500 hover:text-nervel-600 transition-colors"
              >
                Change phone number
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

/* ─────────────── Main Login Page ─────────────── */

export default function LoginPage() {
  const router = useRouter();
  const { user, login, signup, loginWithGoogle, loginWithLinkedIn, loginWithPhone } = useAuth();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [showPhoneModal, setShowPhoneModal] = useState(false);

  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Redirect if already logged in
  useEffect(() => {
    if (user) router.replace('/dashboard');
  }, [user, router]);

  const validateEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!validateEmail(email)) { setError('Please enter a valid email address'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters'); return; }
    try {
      setLoading(true);
      await login(email, password);
      router.push('/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Login failed');
      setLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) { setError('Please enter your full name'); return; }
    if (!validateEmail(email)) { setError('Please enter a valid email address'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters'); return; }
    if (password !== confirmPassword) { setError('Passwords do not match'); return; }
    if (!agreeTerms) { setError('Please agree to the Terms of Service'); return; }
    try {
      setLoading(true);
      await signup(email, password, name);
      router.push('/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Sign up failed');
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'linkedin') => {
    setError('');
    setLoading(true);
    try {
      if (provider === 'google') await loginWithGoogle();
      else await loginWithLinkedIn();
      router.push('/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Login failed');
      setLoading(false);
    }
  };

  const handlePhoneSuccess = async (phone: string) => {
    setShowPhoneModal(false);
    setLoading(true);
    try {
      await loginWithPhone(phone);
      router.push('/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Login failed');
      setLoading(false);
    }
  };

  const strength = getPasswordStrength(password);

  const formVariants = {
    hidden: { opacity: 0, x: mode === 'signin' ? -30 : 30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.35, ease: 'easeOut' } },
    exit: { opacity: 0, x: mode === 'signin' ? 30 : -30, transition: { duration: 0.25 } },
  };

  /* ─── Shared social buttons ─── */
  const SocialButtons = () => (
    <>
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200" />
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="px-3 bg-white text-gray-400 font-medium">or continue with</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => handleSocialLogin('google')}
          disabled={loading}
          className="flex items-center justify-center gap-2 h-12 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all disabled:opacity-50"
        >
          <GoogleIcon className="w-5 h-5" />
          <span className="hidden sm:inline">Google</span>
        </button>
        <button
          type="button"
          onClick={() => handleSocialLogin('linkedin')}
          disabled={loading}
          className="flex items-center justify-center gap-2 h-12 bg-[#0A66C2] rounded-xl text-sm font-medium text-white hover:bg-[#004182] transition-all disabled:opacity-50"
        >
          <LinkedInIcon className="w-4 h-4" />
          <span className="hidden sm:inline">LinkedIn</span>
        </button>
        <button
          type="button"
          onClick={() => setShowPhoneModal(true)}
          disabled={loading}
          className="flex items-center justify-center gap-2 h-12 bg-gray-100 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-200 transition-all disabled:opacity-50"
        >
          <Phone className="w-4 h-4" />
          <span className="hidden sm:inline">Phone</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex">
      {/* ─────────────── Left Panel ─────────────── */}
      <div className="hidden lg:flex lg:w-[48%] xl:w-[52%] relative bg-nervel-950 text-white flex-col justify-between p-10 xl:p-14 overflow-hidden">
        <FloatingShapes />

        {/* Top branding */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-nervel-500 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight">Nervelai</span>
          </div>
        </div>

        {/* Center content */}
        <div className="relative z-10 max-w-lg">
          <motion.h1
            className="text-4xl xl:text-5xl font-bold leading-tight mb-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Your launchpad for{' '}
            <span className="bg-gradient-to-r from-nervel-400 to-cyan-400 bg-clip-text text-transparent">
              ambitious IoT projects
            </span>
          </motion.h1>
          <motion.p
            className="text-nervel-200/70 text-lg leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Design, simulate, and prototype embedded systems with AI-powered tools.
            From Arduino to ESP32 — bring your hardware ideas to life.
          </motion.p>

          {/* Feature pills */}
          <motion.div
            className="flex flex-wrap gap-2.5 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            {['Circuit Simulation', 'AI Copilot', 'Real-time Collab', 'Code Generation'].map((f) => (
              <span key={f} className="px-3.5 py-1.5 text-xs font-medium bg-white/10 backdrop-blur-sm rounded-full border border-white/10 text-nervel-200">
                {f}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Bottom testimonial */}
        <motion.div
          className="relative z-10 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          <p className="text-nervel-100/80 text-sm leading-relaxed italic mb-4">
            &ldquo;Nervelai transformed how I learn embedded systems. I went from zero hardware experience to
            building a complete IoT weather station in just two weeks. The simulator is incredibly accurate.&rdquo;
          </p>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-nervel-400 to-cyan-400 flex items-center justify-center text-sm font-bold">
              AP
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Arjun Patel</p>
              <p className="text-xs text-nervel-300/60">ECE Student, IIT Bombay</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ─────────────── Right Panel (Form) ─────────────── */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 bg-white">
        <div className="w-full max-w-[420px]">
          {/* Mobile branding */}
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <div className="w-9 h-9 rounded-xl bg-nervel-600 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">Nervelai</span>
          </div>

          {/* Heading */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              {mode === 'signin' ? 'Welcome back' : 'Create account'}
            </h2>
            <p className="text-gray-500 mt-1.5 text-sm">
              {mode === 'signin'
                ? 'Sign in to continue building amazing IoT projects'
                : 'Start your IoT journey with Nervelai today'}
            </p>
          </motion.div>

          {/* Tabs */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-7">
            {(['signin', 'signup'] as const).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setError(''); }}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                  mode === m
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {m === 'signin' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.div
                className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm flex items-start gap-2"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <X className="w-4 h-4 mt-0.5 shrink-0" />
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <AnimatePresence mode="wait">
            {mode === 'signin' ? (
              <motion.form
                key="signin"
                variants={formVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onSubmit={handleSignIn}
                className="space-y-4"
              >
                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-12 pl-10 pr-4 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-nervel-500/30 focus:border-nervel-500 transition-all placeholder:text-gray-400"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full h-12 pl-10 pr-11 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-nervel-500/30 focus:border-nervel-500 transition-all placeholder:text-gray-400"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      tabIndex={-1}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember me + Forgot */}
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded border-gray-300 text-nervel-600 focus:ring-nervel-500"
                    />
                    <span className="text-gray-600">Remember me</span>
                  </label>
                  <button type="button" className="text-nervel-600 hover:text-nervel-700 font-medium transition-colors">
                    Forgot password?
                  </button>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 bg-nervel-600 text-white rounded-xl font-semibold text-sm hover:bg-nervel-700 shadow-lg shadow-nervel-600/25 transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98]"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                  {loading ? 'Signing in...' : 'Sign In'}
                </button>

                <SocialButtons />

                <p className="text-center text-sm text-gray-500 mt-6">
                  Don&apos;t have an account?{' '}
                  <button type="button" onClick={() => { setMode('signup'); setError(''); }} className="text-nervel-600 font-semibold hover:text-nervel-700 transition-colors">
                    Sign up
                  </button>
                </p>
              </motion.form>
            ) : (
              <motion.form
                key="signup"
                variants={formVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onSubmit={handleSignUp}
                className="space-y-4"
              >
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full h-12 pl-10 pr-4 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-nervel-500/30 focus:border-nervel-500 transition-all placeholder:text-gray-400"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-12 pl-10 pr-4 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-nervel-500/30 focus:border-nervel-500 transition-all placeholder:text-gray-400"
                    />
                  </div>
                </div>

                {/* Password with strength */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Min. 6 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full h-12 pl-10 pr-11 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-nervel-500/30 focus:border-nervel-500 transition-all placeholder:text-gray-400"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      tabIndex={-1}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {password.length > 0 && (
                    <motion.div
                      className="mt-2"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                    >
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${strength.color}`}
                          initial={{ width: 0 }}
                          animate={{ width: strength.width === 'w-1/4' ? '25%' : strength.width === 'w-2/4' ? '50%' : '100%' }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                      <p className={`text-xs mt-1 font-medium ${
                        strength.label === 'Weak' ? 'text-red-500' : strength.label === 'Medium' ? 'text-amber-500' : 'text-emerald-500'
                      }`}>
                        {strength.label} password
                      </p>
                    </motion.div>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Re-enter password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className={`w-full h-12 pl-10 pr-11 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-nervel-500/30 transition-all placeholder:text-gray-400 ${
                        confirmPassword && confirmPassword !== password
                          ? 'border-red-300 focus:border-red-500'
                          : confirmPassword && confirmPassword === password
                          ? 'border-emerald-300 focus:border-emerald-500'
                          : 'border-gray-200 focus:border-nervel-500'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      tabIndex={-1}
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {confirmPassword && confirmPassword !== password && (
                    <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
                  )}
                </div>

                {/* Terms */}
                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded border-gray-300 text-nervel-600 focus:ring-nervel-500"
                  />
                  <span className="text-sm text-gray-600 leading-snug">
                    I agree to the{' '}
                    <button type="button" className="text-nervel-600 font-medium hover:underline">Terms of Service</button>
                    {' '}and{' '}
                    <button type="button" className="text-nervel-600 font-medium hover:underline">Privacy Policy</button>
                  </span>
                </label>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 bg-nervel-600 text-white rounded-xl font-semibold text-sm hover:bg-nervel-700 shadow-lg shadow-nervel-600/25 transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98]"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                  {loading ? 'Creating account...' : 'Create Account'}
                </button>

                <SocialButtons />

                <p className="text-center text-sm text-gray-500 mt-6">
                  Already have an account?{' '}
                  <button type="button" onClick={() => { setMode('signin'); setError(''); }} className="text-nervel-600 font-semibold hover:text-nervel-700 transition-colors">
                    Sign in
                  </button>
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Phone Modal */}
      <AnimatePresence>
        {showPhoneModal && (
          <PhoneLoginModal onClose={() => setShowPhoneModal(false)} onSuccess={handlePhoneSuccess} />
        )}
      </AnimatePresence>

      {/* Full-screen loading overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div
            className="fixed inset-0 z-40 bg-white/60 backdrop-blur-sm flex items-center justify-center pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="flex flex-col items-center gap-3"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
            >
              <div className="w-12 h-12 rounded-2xl bg-nervel-600 flex items-center justify-center shadow-lg shadow-nervel-600/30">
                <Loader2 className="w-6 h-6 text-white animate-spin" />
              </div>
              <p className="text-sm font-medium text-gray-600">Authenticating...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
