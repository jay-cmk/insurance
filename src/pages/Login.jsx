import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { Shield, Phone, Lock } from 'lucide-react';
import { pageTransition, fadeInCard, staggerContainer } from '../motion/variants.js';
import { useAuth } from '../context/AuthContext.jsx';

function Login() {
  const { loginWithGoogle, sendOtpToPhone, verifyOtp } = useAuth();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const handleGoogleLogin = async () => {
    try {
      setError('');
      setLoading(true);
      await loginWithGoogle();
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to login with Google.');
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!phone) return;
    try {
      setError('');
      setLoading(true);
      const formatted = phone.startsWith('+') ? phone : `+91${phone}`;
      await sendOtpToPhone(formatted, 'recaptcha-container');
      setOtpSent(true);
    } catch (err) {
      setError(err.message || 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp) return;
    try {
      setError('');
      setLoading(true);
      await verifyOtp(otp);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-1 items-center justify-center"
    >
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid w-full max-w-4xl gap-8 rounded-[28px] border border-white/10 bg-gradient-glass p-4 shadow-glass-soft backdrop-blur-glass md:grid-cols-[1.1fr_1fr] md:p-6"
      >
        <motion.div variants={fadeInCard} className="space-y-4">
          <h1 className="text-xl font-semibold text-white md:text-2xl">
            Welcome back to{' '}
            <span className="bg-gradient-to-r from-brand-200 to-accent-200 bg-clip-text text-transparent">
              InsureTrust
            </span>
          </h1>
          <p className="text-sm text-slate-300 md:text-base">
            Log in to manage your policies, track claims, and get personalised
            cover recommendations.
          </p>

          <div className="mt-4 space-y-3">
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-soft hover:bg-slate-50 disabled:opacity-70"
            >
              <Shield className="h-4 w-4" />
              Continue with Google
            </button>

            <div className="flex items-center gap-3 text-[11px] text-slate-400">
              <span className="h-px flex-1 bg-slate-700" />
              <span>or login with mobile</span>
              <span className="h-px flex-1 bg-slate-700" />
            </div>

            <form
              onSubmit={otpSent ? handleVerifyOtp : handleSendOtp}
              className="space-y-3 text-xs md:text-sm"
            >
              <div className="space-y-1.5">
                <label
                  htmlFor="phone"
                  className="flex items-center justify-between text-[11px] text-slate-300 md:text-xs"
                >
                  <span>Mobile number</span>
                  <span>We&apos;ll send a secure OTP</span>
                </label>
                <div className="flex items-center gap-2 rounded-2xl border border-white/15 bg-slate-900/80 px-3 py-2 shadow-soft focus-within:border-brand-400/70">
                  <span className="text-xs text-slate-300">+91</span>
                  <input
                    id="phone"
                    type="tel"
                    inputMode="numeric"
                    placeholder="98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-6 flex-1 bg-transparent text-sm text-slate-50 outline-none placeholder:text-slate-500"
                  />
                  <Phone className="h-4 w-4 text-slate-500" />
                </div>
              </div>

              {otpSent && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="otp"
                    className="flex items-center justify-between text-[11px] text-slate-300 md:text-xs"
                  >
                    <span>Enter OTP</span>
                    <span>Sent to your mobile</span>
                  </label>
                  <div className="flex items-center gap-2 rounded-2xl border border-brand-400/60 bg-slate-900/80 px-3 py-2 shadow-soft">
                    <input
                      id="otp"
                      type="tel"
                      inputMode="numeric"
                      placeholder="6-digit OTP"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      className="h-6 flex-1 bg-transparent text-sm text-slate-50 outline-none placeholder:text-slate-500"
                    />
                    <Lock className="h-4 w-4 text-slate-500" />
                  </div>
                </div>
              )}

              {error && (
                <p className="text-[11px] text-rose-300 md:text-xs">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-500 via-brand-400 to-accent-500 px-4 py-2.5 text-sm font-semibold text-white shadow-soft hover:shadow-glass-soft disabled:opacity-70"
              >
                {loading ? (
                  <span>Processing…</span>
                ) : otpSent ? (
                  <span>Verify OTP &amp; Login</span>
                ) : (
                  <span>Send OTP</span>
                )}
              </button>
            </form>
          </div>

          <p className="pt-2 text-[11px] text-slate-400">
            By continuing, you agree to our Terms of Use and Privacy Policy.
          </p>
        </motion.div>

        <motion.div
          variants={fadeInCard}
          className="hidden flex-col justify-between rounded-[22px] bg-slate-950/70 p-4 text-xs text-slate-200 shadow-soft md:flex"
        >
          <div>
            <h2 className="text-sm font-semibold text-white md:text-base">
              Bank-grade security for your data
            </h2>
            <p className="mt-2 text-[11px] text-slate-300 md:text-xs">
              We use industry-standard encryption and login flows powered by
              Firebase to keep your identity secure.
            </p>
          </div>
          <ul className="mt-4 space-y-2 text-[11px] text-slate-300 md:text-xs">
            <li>• OTP is verified directly by Google&apos;s secure infrastructure.</li>
            <li>• We never share your data with insurers without consent.</li>
            <li>• You can delete your account and data anytime from your profile.</li>
          </ul>
        </motion.div>
        <div id="recaptcha-container" />
      </motion.div>
    </motion.div>
  );
}

export default Login;


