import { zodResolver } from '@hookform/resolvers/zod';
import { ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { AnimatedLogo } from '../components/AnimatedLogo';
import { useAuth } from '../context/AuthContext';
import { SUPPORTED_LANGUAGES } from '../utils/i18n';

const loginSchema = z.object({
  email: z.string().email('Valid email is required'),
  password: z.string().min(1, 'Password is required'),
});

const registerSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid email is required'),
  password: z.string().min(8, 'Minimum 8 characters required'),
  preferredLanguage: z.enum(['en', 'hi', 'hinglish']).default('en'),
});

type LoginValues = z.infer<typeof loginSchema>;
type RegisterValues = z.infer<typeof registerSchema>;

export function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('register');
  const [serverError, setServerError] = useState<string | null>(null);
  const { login, register: registerAccount } = useAuth();
  const navigate = useNavigate();

  const loginForm = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const registerForm = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: '', email: '', password: '', preferredLanguage: 'en' },
  });

  const handleLogin = async (values: LoginValues) => {
    setServerError(null);
    try {
      await login(values.email, values.password);
      navigate('/dashboard');
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { error?: string } } })?.response?.data?.error ||
        'Unable to sign in. Check your credentials.';
      setServerError(msg);
    }
  };

  const handleRegister = async (values: RegisterValues) => {
    setServerError(null);
    try {
      await registerAccount(values);
      navigate('/dashboard');
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { error?: string } } })?.response?.data?.error ||
        'Unable to create account.';
      setServerError(msg);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-glow space-y-6">
        <div className="flex flex-col items-center text-center gap-2">
          <AnimatedLogo size={48} />
          <h1 className="font-display text-2xl font-bold text-white">
            {mode === 'login' ? 'Sign In to JANSAHAYAK AI' : 'Create Citizen Account'}
          </h1>
          <p className="text-xs text-slate-400">
            Access personalized Madhya Pradesh scholarship & civic guidance with live execution traces.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-navy-950 border border-slate-800">
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setServerError(null);
            }}
            className={`py-2 rounded-lg text-xs font-semibold transition ${
              mode === 'register' ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white' : 'text-slate-400'
            }`}
          >
            Create Account
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setServerError(null);
            }}
            className={`py-2 rounded-lg text-xs font-semibold transition ${
              mode === 'login' ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white' : 'text-slate-400'
            }`}
          >
            Sign In
          </button>
        </div>

        {serverError && (
          <div
            role="alert"
            className="rounded-xl bg-rose-950/50 border border-rose-500/40 px-3 py-2 text-xs text-rose-200"
          >
            {serverError}
          </div>
        )}

        {mode === 'login' ? (
          <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1" htmlFor="login-email">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                {...loginForm.register('email')}
                className="w-full rounded-xl bg-navy-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400"
                placeholder="citizen@example.com"
              />
              {loginForm.formState.errors.email && (
                <p className="text-xs text-rose-400 mt-1">{loginForm.formState.errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1" htmlFor="login-password">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                {...loginForm.register('password')}
                className="w-full rounded-xl bg-navy-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400"
                placeholder="••••••••"
              />
              {loginForm.formState.errors.password && (
                <p className="text-xs text-rose-400 mt-1">{loginForm.formState.errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loginForm.formState.isSubmitting}
              className="w-full py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-blue-600 to-cyan-500 hover:brightness-110 text-white disabled:opacity-50"
            >
              {loginForm.formState.isSubmitting ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
        ) : (
          <form onSubmit={registerForm.handleSubmit(handleRegister)} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1" htmlFor="reg-name">
                Full Name
              </label>
              <input
                id="reg-name"
                type="text"
                {...registerForm.register('fullName')}
                className="w-full rounded-xl bg-navy-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400"
                placeholder="Aarav Sharma"
              />
              {registerForm.formState.errors.fullName && (
                <p className="text-xs text-rose-400 mt-1">{registerForm.formState.errors.fullName.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1" htmlFor="reg-email">
                Email Address
              </label>
              <input
                id="reg-email"
                type="email"
                {...registerForm.register('email')}
                className="w-full rounded-xl bg-navy-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400"
                placeholder="student@example.com"
              />
              {registerForm.formState.errors.email && (
                <p className="text-xs text-rose-400 mt-1">{registerForm.formState.errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1" htmlFor="reg-password">
                Password (min 8 chars)
              </label>
              <input
                id="reg-password"
                type="password"
                {...registerForm.register('password')}
                className="w-full rounded-xl bg-navy-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400"
                placeholder="StrongPassword123"
              />
              {registerForm.formState.errors.password && (
                <p className="text-xs text-rose-400 mt-1">{registerForm.formState.errors.password.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1" htmlFor="reg-lang">
                Preferred Language
              </label>
              <select
                id="reg-lang"
                {...registerForm.register('preferredLanguage')}
                className="w-full rounded-xl bg-navy-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400"
              >
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.nativeLabel} ({l.label})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={registerForm.formState.isSubmitting}
              className="w-full py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-blue-600 to-cyan-500 hover:brightness-110 text-white disabled:opacity-50"
            >
              {registerForm.formState.isSubmitting ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>
        )}

        <div className="flex items-center gap-2 text-[11px] text-slate-400 pt-2 border-t border-slate-800">
          <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
          <span>Protected by bcrypt password hashing, JWT authentication, and Zod validation.</span>
        </div>
      </div>
    </div>
  );
}
