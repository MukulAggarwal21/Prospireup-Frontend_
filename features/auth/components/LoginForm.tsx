'use client';

/**
 * @file LoginForm.tsx
 * @description Login tab — email + password with inline validation errors.
 * Handles its own local field state; delegates submission to the hook.
 * Enter key submits via native <form> behaviour.
 */

import React, { useState } from 'react';
import { Eye, EyeOff, Info, Loader2 } from 'lucide-react';
import type { LoginFieldErrors } from '@/features/auth/lib/auth.validators';

interface LoginFormProps {
  loginErrors: LoginFieldErrors;
  isLoading: boolean;
  onSubmit: (email: string, password: string) => Promise<void>;
  onSwitchToSignup: () => void;
}

export function LoginForm({
  loginErrors,
  isLoading,
  onSubmit,
  onSwitchToSignup,
}: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordInfo, setShowPasswordInfo] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(email, password);
  };

  const inputBase =
    'w-full px-4 py-3 bg-slate-50 border rounded-lg focus:outline-none transition-colors text-slate-900 placeholder-slate-400 text-sm';
  const inputNormal = `${inputBase} border-slate-200 focus:border-blue-500`;
  const inputError = `${inputBase} border-red-400 focus:border-red-500 bg-red-50`;
  const labelBase = 'block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5';

  return (
    <>
      {/* Header */}
      <div className="text-center mb-6 mt-1">
        <h2 className="text-2xl sm:text-3xl font-serif text-slate-900 mb-1.5">
          Welcome Back
        </h2>
        <p className="text-slate-500 text-sm font-light tracking-wide">
          Sign in to your ProspireUp account
        </p>
      </div>

      {/* Native <form> — pressing Enter auto-submits */}
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Email */}
        <div>
          <label htmlFor="login-email" className={labelBase}>
            Email Address
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="john@example.com"
            className={loginErrors.email ? inputError : inputNormal}
          />
          {loginErrors.email && (
            <p className="mt-1 text-xs text-red-500">{loginErrors.email}</p>
          )}
        </div>

        {/* Password */}
        <div>
          {/* Label row with info icon */}
          <div className="flex items-center gap-1.5 mb-1.5">
            <label
              htmlFor="login-password"
              className="text-xs font-semibold text-slate-500 uppercase tracking-widest leading-none"
            >
              Password
            </label>
            <div className="relative inline-flex items-center">
              <button
                type="button"
                aria-label="Password requirements"
                onClick={() => setShowPasswordInfo((v) => !v)}
                onBlur={() => setShowPasswordInfo(false)}
                className="inline-flex items-center justify-center text-slate-400 hover:text-blue-500 transition-colors focus:outline-none leading-none"
              >
                <Info size={13} className="shrink-0" />
              </button>
              {showPasswordInfo && (
                <div className="absolute left-0 bottom-full mb-2 z-20 w-60 bg-slate-900 text-white text-xs rounded-lg px-3 py-2.5 shadow-xl leading-relaxed">
                  <p className="font-semibold mb-1">Password must contain:</p>
                  <ul className="space-y-0.5 list-disc list-inside text-slate-300">
                    <li>At least 8 characters</li>
                    <li>At least 1 uppercase letter</li>
                    <li>At least 1 lowercase letter</li>
                    <li>At least 1 number</li>
                  </ul>
                  <div className="absolute -bottom-1.5 left-2 w-3 h-3 bg-slate-900 rotate-45" />
                </div>
              )}
            </div>
          </div>

          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={`${loginErrors.password ? inputError : inputNormal} pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
          {loginErrors.password && (
            <p className="mt-1 text-xs text-red-500">{loginErrors.password}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-60 text-white font-bold uppercase tracking-widest py-3.5 rounded-lg transition-colors text-xs mt-2"
        >
          {isLoading && <Loader2 className="animate-spin" size={16} />}
          {isLoading ? 'Signing in…' : 'Sign In'}
        </button>
      </form>

      {/* Footer */}
      <div className="text-center mt-5">
        <p className="text-sm text-slate-500">
          Don&apos;t have an account?{' '}
          <button
            type="button"
            onClick={onSwitchToSignup}
            className="text-blue-600 hover:text-blue-800 font-semibold transition-colors"
          >
            Sign Up
          </button>
        </p>
      </div>
    </>
  );
}
