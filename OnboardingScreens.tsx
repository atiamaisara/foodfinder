import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Crosshair,
  Eye,
  EyeOff,
  MapPin,
  Search,
} from 'lucide-react';
import { CampusLocation } from '../types';
import { BrandLogo, PinBadge } from '../components/Icons';

export function WelcomeScreen({
  onCreateAccount,
  onLogin,
}: {
  onCreateAccount: () => void;
  onLogin: () => void;
}) {
  return (
    <div className="min-h-[100dvh] flex flex-col px-5 pt-5 pb-8">
      <div className="mb-7">
        <BrandLogo />
      </div>

      <div
        className="rounded-[28px] p-5 border mb-9"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <div
          className="rounded-[22px] overflow-hidden aspect-[1.06/1] flex items-center justify-center mb-4"
          style={{ backgroundColor: 'var(--ff-cream)' }}
        >
          <img
            src="/images/stall-sketch.jpg"
            alt="Campus café stall illustration"
            className="w-full h-full object-contain p-2"
          />
        </div>
        <div className="flex items-center gap-2 text-[12px] tracking-[0.1em] uppercase">
          <MapPin
            className="w-3.5 h-3.5 shrink-0"
            style={{ color: 'var(--ff-accent)' }}
          />
          <span style={{ color: 'var(--ff-text-secondary)' }}>
            UUM, SINTOK · KEDAH
          </span>
        </div>
      </div>

      <div className="mt-auto">
        <h1
          className="text-[36px] font-normal leading-[1.12] tracking-[-0.02em] mb-4"
          style={{ color: 'var(--ff-text)' }}
        >
          Good food.
          <br />
          Closer to campus.
        </h1>
        <p
          className="text-[15px] leading-[1.55] mb-8 max-w-[38ch]"
          style={{ color: 'var(--ff-text-secondary)' }}
        >
          Find restaurants, cafés and stalls around UUM. Discover your next
          favourite, one bite at a time.
        </p>

        <button
          type="button"
          onClick={onCreateAccount}
          className="w-full h-[58px] rounded-2xl px-5 flex items-center justify-between text-[15px] font-medium mb-3 transition-opacity hover:opacity-95 active:scale-[0.99]"
          style={{
            backgroundColor: 'var(--ff-accent)',
            color: 'var(--ff-accent-text)',
          }}
        >
          <span>Create an account</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={onLogin}
          className="w-full h-[58px] rounded-2xl px-5 flex items-center justify-between text-[15px] font-medium border transition-colors hover:opacity-90 active:scale-[0.99]"
          style={{
            backgroundColor: 'var(--ff-surface)',
            borderColor: 'var(--ff-border)',
            color: 'var(--ff-text)',
          }}
        >
          <span>Log in</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

export function LoginScreen({
  defaultEmail,
  onBack,
  onSignup,
  onSubmit,
}: {
  defaultEmail: string;
  onBack: () => void;
  onSignup: () => void;
  onSubmit: (email: string) => void;
}) {
  const [email, setEmail] = useState(defaultEmail === 'aina@uum.edu.my' ? '' : defaultEmail);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [resetNote, setResetNote] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    onSubmit(email.trim());
  };

  return (
    <div className="min-h-[100dvh] flex flex-col px-5 pt-5 pb-8">
      <div className="mb-6">
        <BrandLogo onClick={onBack} />
      </div>

      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-[14px] mb-7 self-start hover:opacity-80"
        style={{ color: 'var(--ff-text-secondary)' }}
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to welcome</span>
      </button>

      <h1
        className="text-[36px] font-normal leading-tight tracking-[-0.02em] mb-2"
        style={{ color: 'var(--ff-text)' }}
      >
        Welcome back.
      </h1>
      <p
        className="text-[15px] mb-7"
        style={{ color: 'var(--ff-text-secondary)' }}
      >
        Good to see you. Let&apos;s find your next bite.
      </p>

      <div
        className="rounded-2xl p-4 border flex items-center gap-3.5 mb-7"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <PinBadge />
        <div>
          <p
            className="text-[14px] font-medium leading-snug"
            style={{ color: 'var(--ff-text)' }}
          >
            Your campus, your favourites.
          </p>
          <p
            className="text-[13px] mt-0.5"
            style={{ color: 'var(--ff-text-secondary)' }}
          >
            UUM, Sintok, Kedah
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col flex-1">
        <label
          htmlFor="login-email"
          className="text-[13px] font-medium mb-2"
          style={{ color: 'var(--ff-text)' }}
        >
          Email address
        </label>
        <input
          id="login-email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError('');
            setResetNote('');
          }}
          className="w-full h-14 rounded-2xl px-4 text-[15px] border mb-5 outline-none focus:border-[var(--ff-accent)]"
          style={{
            backgroundColor: 'var(--ff-surface)',
            borderColor: 'var(--ff-border)',
            color: 'var(--ff-text)',
          }}
        />

        <label
          htmlFor="login-password"
          className="text-[13px] font-medium mb-2"
          style={{ color: 'var(--ff-text)' }}
        >
          Password
        </label>
        <div className="relative mb-5">
          <input
            id="login-password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
            }}
            className="w-full h-14 rounded-2xl pl-4 pr-12 text-[15px] border outline-none focus:border-[var(--ff-accent)]"
            style={{
              backgroundColor: 'var(--ff-surface)',
              borderColor: 'var(--ff-border)',
              color: 'var(--ff-text)',
            }}
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-lg"
            style={{ color: 'var(--ff-text-secondary)' }}
          >
            {showPassword ? (
              <EyeOff className="w-5 h-5" />
            ) : (
              <Eye className="w-5 h-5" />
            )}
          </button>
        </div>

        <div className="flex items-center justify-between mb-6">
          <button
            type="button"
            onClick={() => setRememberMe((r) => !r)}
            className="inline-flex items-center gap-2.5 text-[14px]"
            style={{ color: 'var(--ff-text-secondary)' }}
          >
            <span
              className="w-5 h-5 rounded-md flex items-center justify-center border transition-colors"
              style={{
                backgroundColor: rememberMe
                  ? 'var(--ff-accent)'
                  : 'transparent',
                borderColor: rememberMe
                  ? 'var(--ff-accent)'
                  : 'var(--ff-border)',
              }}
            >
              {rememberMe && (
                <Check
                  className="w-3.5 h-3.5"
                  style={{ color: 'var(--ff-accent-text)' }}
                  strokeWidth={3}
                />
              )}
            </span>
            <span>Remember me</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setResetNote(
                'Enter any 8+ character password below to access your account.'
              )
            }
            className="text-[14px] hover:underline"
            style={{ color: 'var(--ff-accent)' }}
          >
            Forgot password?
          </button>
        </div>

        {error && (
          <p className="text-[13px] mb-3" style={{ color: 'var(--ff-accent)' }}>
            {error}
          </p>
        )}
        {resetNote && (
          <p
            className="text-[13px] mb-3"
            style={{ color: 'var(--ff-text-secondary)' }}
          >
            {resetNote}
          </p>
        )}

        <button
          type="submit"
          className="w-full h-[58px] rounded-2xl px-5 flex items-center justify-between text-[15px] font-medium mb-4 transition-opacity hover:opacity-95 active:scale-[0.99]"
          style={{
            backgroundColor: 'var(--ff-accent)',
            color: 'var(--ff-accent-text)',
          }}
        >
          <span>Log in</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        <p
          className="text-[13px] mb-7"
          style={{ color: 'var(--ff-text-muted)' }}
        >
          Tip: Enter any 8+ character password to log in.
        </p>

        <div className="flex items-center justify-between text-[14px] mb-10">
          <span style={{ color: 'var(--ff-text-secondary)' }}>
            New to FOODFINDER?
          </span>
          <button
            type="button"
            onClick={onSignup}
            className="inline-flex items-center gap-1 font-medium hover:underline"
            style={{ color: 'var(--ff-accent)' }}
          >
            <span>Sign up</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <p
          className="text-[13px] mt-auto"
          style={{ color: 'var(--ff-text-muted)' }}
        >
          Made for your next bite around UUM.
        </p>
      </form>
    </div>
  );
}

export function SignupScreen({
  onBack,
  onLogin,
  onSubmit,
}: {
  onBack: () => void;
  onLogin: () => void;
  onSubmit: (name: string, email: string) => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Please use at least 8 characters for your password.');
      return;
    }
    if (!agreed) {
      setError('Please agree to the Terms of Service and Privacy Policy.');
      return;
    }
    onSubmit(name.trim(), email.trim());
  };

  return (
    <div className="min-h-[100dvh] flex flex-col px-5 pt-5 pb-8">
      <div className="mb-5">
        <BrandLogo onClick={onBack} />
      </div>

      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-[14px] mb-7 self-start hover:opacity-80"
        style={{ color: 'var(--ff-text-secondary)' }}
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to welcome</span>
      </button>

      {/* 3-step indicator */}
      <div className="flex items-center justify-between gap-2 mb-8">
        {[
          { num: 1, label: 'Account', active: true },
          { num: 2, label: 'Location', active: false },
          { num: 3, label: 'Explore', active: false },
        ].map((step) => (
          <div key={step.num} className="flex items-center gap-2.5">
            <span
              className="w-7 h-7 rounded-full flex items-center justify-center text-[13px] font-medium tabular-nums"
              style={{
                backgroundColor: step.active
                  ? 'var(--ff-accent)'
                  : 'var(--ff-surface-elevated)',
                color: step.active
                  ? 'var(--ff-accent-text)'
                  : 'var(--ff-text-secondary)',
              }}
            >
              {step.num}
            </span>
            <span
              className="text-[14px]"
              style={{
                color: step.active
                  ? 'var(--ff-text)'
                  : 'var(--ff-text-secondary)',
              }}
            >
              {step.label}
            </span>
          </div>
        ))}
      </div>

      <h1
        className="text-[36px] font-normal leading-[1.12] tracking-[-0.02em] mb-2.5"
        style={{ color: 'var(--ff-text)' }}
      >
        Your next favourite
        <br />
        starts here.
      </h1>
      <p
        className="text-[15px] mb-7"
        style={{ color: 'var(--ff-text-secondary)' }}
      >
        Join your campus food community.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col flex-1">
        <label
          htmlFor="signup-name"
          className="text-[13px] font-medium mb-2"
          style={{ color: 'var(--ff-text)' }}
        >
          Full name
        </label>
        <input
          id="signup-name"
          type="text"
          placeholder="Enter your full name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError('');
          }}
          className="w-full h-14 rounded-2xl px-4 text-[15px] border mb-5 outline-none focus:border-[var(--ff-accent)]"
          style={{
            backgroundColor: 'var(--ff-surface)',
            borderColor: 'var(--ff-border)',
            color: 'var(--ff-text)',
          }}
        />

        <label
          htmlFor="signup-email"
          className="text-[13px] font-medium mb-2"
          style={{ color: 'var(--ff-text)' }}
        >
          Email address
        </label>
        <input
          id="signup-email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError('');
          }}
          className="w-full h-14 rounded-2xl px-4 text-[15px] border mb-5 outline-none focus:border-[var(--ff-accent)]"
          style={{
            backgroundColor: 'var(--ff-surface)',
            borderColor: 'var(--ff-border)',
            color: 'var(--ff-text)',
          }}
        />

        <label
          htmlFor="signup-password"
          className="text-[13px] font-medium mb-2"
          style={{ color: 'var(--ff-text)' }}
        >
          Password
        </label>
        <div className="relative mb-2">
          <input
            id="signup-password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Create a password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
            }}
            className="w-full h-14 rounded-2xl pl-4 pr-12 text-[15px] border outline-none focus:border-[var(--ff-accent)]"
            style={{
              backgroundColor: 'var(--ff-surface)',
              borderColor: 'var(--ff-border)',
              color: 'var(--ff-text)',
            }}
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-lg"
            style={{ color: 'var(--ff-text-secondary)' }}
          >
            {showPassword ? (
              <EyeOff className="w-5 h-5" />
            ) : (
              <Eye className="w-5 h-5" />
            )}
          </button>
        </div>
        <p
          className="text-[13px] mb-6"
          style={{ color: 'var(--ff-text-muted)' }}
        >
          Use at least 8 characters.
        </p>

        <button
          type="button"
          onClick={() => {
            setAgreed((a) => !a);
            setError('');
          }}
          className="flex items-start gap-3 text-left text-[13px] mb-7"
          style={{ color: 'var(--ff-text-secondary)' }}
        >
          <span
            className="w-5 h-5 rounded-md flex items-center justify-center border shrink-0 mt-0.5 transition-colors"
            style={{
              backgroundColor: agreed ? 'var(--ff-accent)' : 'transparent',
              borderColor: agreed ? 'var(--ff-accent)' : 'var(--ff-border)',
            }}
          >
            {agreed && (
              <Check
                className="w-3.5 h-3.5"
                style={{ color: 'var(--ff-accent-text)' }}
                strokeWidth={3}
              />
            )}
          </span>
          <span className="leading-snug">
            I agree to the Terms of Service and Privacy Policy.
          </span>
        </button>

        {error && (
          <p className="text-[13px] mb-3" style={{ color: 'var(--ff-accent)' }}>
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full h-[58px] rounded-2xl px-5 flex items-center justify-between text-[15px] font-medium mb-6 transition-opacity hover:opacity-95 active:scale-[0.99]"
          style={{
            backgroundColor: 'var(--ff-accent)',
            color: 'var(--ff-accent-text)',
          }}
        >
          <span>Create account</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        <div className="flex items-center justify-between text-[14px] mb-8">
          <span style={{ color: 'var(--ff-text-secondary)' }}>
            Already have an account?
          </span>
          <button
            type="button"
            onClick={onLogin}
            className="inline-flex items-center gap-1 font-medium hover:underline"
            style={{ color: 'var(--ff-accent)' }}
          >
            <span>Log in</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <p
          className="text-[13px] mt-auto"
          style={{ color: 'var(--ff-text-muted)' }}
        >
          Made for your next bite around UUM.
        </p>
      </form>
    </div>
  );
}

export function LocationScreen({
  locations,
  selectedId,
  onConfirm,
}: {
  locations: CampusLocation[];
  selectedId: string;
  onConfirm: (id: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState(selectedId);
  const [geoStatus, setGeoStatus] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return locations;
    return locations.filter(
      (loc) =>
        loc.name.toLowerCase().includes(q) ||
        loc.address.toLowerCase().includes(q)
    );
  }, [locations, query]);

  const mapSlots: { id?: string; label?: string }[] = [
    {},
    { id: 'varsity-mall', label: 'Varsity Mall' },
    {},
    { id: 'inasis-tm', label: 'Inasis TM' },
    { id: 'uum', label: 'UUM Sintok' },
    {},
    { id: 'inasis-petronas', label: 'Inasis Petronas' },
    {},
    { id: 'changlun', label: 'Changlun' },
  ];

  const handleUseCurrentLocation = () => {
    setActiveId('uum');
    setGeoStatus('Set to UUM Sintok, Kedah.');
  };

  return (
    <div className="px-4 pt-2 pb-10">
      <p
        className="text-[13px] mb-4"
        style={{ color: 'var(--ff-accent)' }}
      >
        01 Account &nbsp;/&nbsp; 02 Location &nbsp;/&nbsp; 03 Explore
      </p>

      <h1
        className="text-[36px] font-normal leading-[1.12] tracking-[-0.02em] mb-2.5"
        style={{ color: 'var(--ff-text)' }}
      >
        Good food,
        <br />
        where you are.
      </h1>
      <p
        className="text-[15px] mb-6"
        style={{ color: 'var(--ff-text-secondary)' }}
      >
        Choose your starting point around UUM.
      </p>

      <div className="relative mb-5">
        <Search
          className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{ color: 'var(--ff-text-muted)' }}
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search campus or nearby area"
          className="w-full h-14 rounded-2xl pl-12 pr-4 text-[15px] border outline-none focus:border-[var(--ff-accent)]"
          style={{
            backgroundColor: 'var(--ff-surface)',
            borderColor: 'var(--ff-border)',
            color: 'var(--ff-text)',
          }}
        />
      </div>

      {/* Area Guide grid */}
      <div
        className="rounded-3xl p-4 border mb-6"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: 'var(--ff-border)',
        }}
      >
        <p
          className="text-[11px] font-medium tracking-[0.12em] uppercase mb-4"
          style={{ color: 'var(--ff-text-muted)' }}
        >
          AREA GUIDE · NOT TO SCALE
        </p>
        <div className="grid grid-cols-3 gap-2.5">
          {mapSlots.map((slot, idx) => {
            if (!slot.id) {
              return (
                <div
                  key={idx}
                  className="h-[72px] rounded-2xl"
                  style={{ backgroundColor: 'var(--ff-surface-alt)' }}
                />
              );
            }
            const isSelected = activeId === slot.id;
            return (
              <button
                key={slot.id}
                type="button"
                onClick={() => setActiveId(slot.id!)}
                className="h-[72px] rounded-2xl px-2 flex items-center justify-center gap-1.5 text-left transition-all active:scale-[0.97]"
                style={{
                  backgroundColor: isSelected
                    ? 'var(--ff-accent)'
                    : 'var(--ff-bg)',
                  color: isSelected
                    ? 'var(--ff-accent-text)'
                    : 'var(--ff-text)',
                  border: isSelected
                    ? '1px solid var(--ff-accent)'
                    : '1px solid var(--ff-border)',
                }}
              >
                <MapPin
                  className="w-4 h-4 shrink-0"
                  style={{
                    color: isSelected
                      ? 'var(--ff-accent-text)'
                      : 'var(--ff-accent)',
                  }}
                />
                <span className="text-[12px] font-medium leading-tight">
                  {slot.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <h2
        className="text-[15px] font-medium mb-3.5 tabular-nums"
        style={{ color: 'var(--ff-text)' }}
      >
        Campus areas &amp; Inasis ({filtered.length})
      </h2>

      <div className="flex flex-col gap-3 mb-6">
        {filtered.map((loc) => {
          const isSelected = activeId === loc.id;
          return (
            <button
              key={loc.id}
              type="button"
              onClick={() => setActiveId(loc.id)}
              className="w-full rounded-2xl p-4 border flex items-center gap-3.5 text-left transition-colors"
              style={{
                backgroundColor: 'var(--ff-surface)',
                borderColor: isSelected
                  ? 'var(--ff-accent)'
                  : 'var(--ff-border)',
                boxShadow: isSelected
                  ? '0 0 0 1px var(--ff-accent)'
                  : undefined,
              }}
            >
              <PinBadge />
              <div className="min-w-0 flex-1">
                <p
                  className="text-[15px] font-medium leading-snug truncate"
                  style={{ color: 'var(--ff-text)' }}
                >
                  {loc.name}
                </p>
                <p
                  className="text-[13px] mt-0.5 truncate"
                  style={{ color: 'var(--ff-text-secondary)' }}
                >
                  {loc.address}
                </p>
              </div>
              {isSelected && (
                <Check
                  className="w-5 h-5 shrink-0"
                  style={{ color: 'var(--ff-accent)' }}
                />
              )}
            </button>
          );
        })}
        {filtered.length === 0 && (
          <p
            className="text-[14px] py-6 text-center"
            style={{ color: 'var(--ff-text-muted)' }}
          >
            No campus areas match &ldquo;{query}&rdquo;.
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={handleUseCurrentLocation}
        className="inline-flex items-center gap-2.5 text-[15px] mb-2 py-2 hover:opacity-80"
        style={{ color: 'var(--ff-text)' }}
      >
        <Crosshair
          className="w-5 h-5"
          style={{ color: 'var(--ff-accent)' }}
        />
        <span>Use my current location</span>
      </button>

      {geoStatus && (
        <p
          className="text-[13px] mb-4"
          style={{ color: 'var(--ff-accent)' }}
        >
          {geoStatus}
        </p>
      )}

      <button
        type="button"
        onClick={() => onConfirm(activeId)}
        className="w-full h-[58px] rounded-2xl px-5 flex items-center justify-between text-[15px] font-medium mt-3 mb-4 transition-opacity hover:opacity-95 active:scale-[0.99]"
        style={{
          backgroundColor: 'var(--ff-accent)',
          color: 'var(--ff-accent-text)',
        }}
      >
        <span>Confirm location</span>
        <ArrowRight className="w-5 h-5" />
      </button>

      <p
        className="text-[13px]"
        style={{ color: 'var(--ff-text-muted)' }}
      >
        Location access is optional. You can change this anytime.
      </p>
    </div>
  );
}
