import { useRef } from 'react';
import { Wordmark } from './SiteHeader.jsx';
import { useController } from './useController.js';

const loadAuth = () => import('./runtime/firebase-auth.js').then(module => module.mountAuthForm);

function showFailure(container) {
  const message = container.querySelector('#auth-message');
  message.hidden = false;
  message.dataset.state = 'error';
  message.textContent = 'Account services are unavailable. Check your connection and reload to try again.';
}

export function SignIn() {
  return <Auth />;
}

export function SignUp() {
  return <Auth signUp />;
}

function Auth({ signUp = false }) {
  const container = useRef(null);
  useController(container, loadAuth, showFailure);
  return (
    <div className="page-controller" ref={container}>
      <aside className="auth-aside">
        <Wordmark />
        <div className="auth-aside-copy"><p className="auth-aside-title">{signUp ? 'Start here.' : 'Welcome back.'}</p></div>
        <p className="auth-aside-foot">Frontend craft / Kigali, Rwanda</p>
      </aside>
      <main className="auth-main">
        <div className="auth-form-wrap">
          <h1>{signUp ? 'Create an account' : 'Sign in'}</h1>
          <p className="form-intro">{signUp ? 'Register with your email or Google account.' : 'Use your email and password, or continue with Google.'}</p>
          <p className="auth-message" id="auth-message" role="status" data-state="pending">Connecting to account services…</p>
          <form className="auth-form" id={signUp ? 'signup-form' : 'signin-form'} action="#" method="post">
            {signUp && <div className="field"><label htmlFor="name">Full name</label><input id="name" name="name" type="text" placeholder="Your name" autoComplete="name" required /></div>}
            <div className="field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></div>
            <PasswordField signUp={signUp} />
            {signUp ? (
              <label className="check-label terms-check"><input type="checkbox" name="terms" required /> I agree to the terms and privacy policy.</label>
            ) : (
              <div className="form-options"><label className="check-label"><input type="checkbox" name="remember" /> Remember me</label><button className="auth-inline-button" id="reset-password" type="button" disabled>Forgot password?</button></div>
            )}
            <button className="button button-dark auth-submit" type="submit" disabled>{signUp ? 'Create account' : 'Sign in'} <span aria-hidden="true">→</span></button>
            <p className="auth-top">{signUp ? <>Already have an account? <a href="signin.html">Sign in</a></> : <>New here? <a href="signup.html">Create an account</a></>}</p>
          </form>
          <div className="auth-divider">or continue with</div>
          <GoogleButton />
          <p className="back-home"><a href="index.html"><span>←</span> Back to portfolio</a></p>
        </div>
      </main>
      <noscript><p>Enable JavaScript to use account services.</p></noscript>
    </div>
  );
}

function PasswordField({ signUp }) {
  return (
    <div className="field">
      <label htmlFor="password">Password</label>
      <div className="password-input-wrap">
        <input id="password" name="password" type="password" autoComplete={signUp ? 'new-password' : 'current-password'} placeholder={signUp ? undefined : 'Enter your password'} aria-describedby={signUp ? 'password-hint' : undefined} minLength={signUp ? 8 : undefined} required />
        <button className="password-toggle" type="button" aria-label="Show password" aria-controls="password" aria-pressed="false" data-password-toggle="" disabled>
          <svg className="password-toggle-show" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg>
          <svg className="password-toggle-hide" viewBox="0 0 24 24" aria-hidden="true" hidden><path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" /><path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a16.7 16.7 0 0 1-3.2 4.1M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7a10.8 10.8 0 0 0 4-.8" /></svg>
        </button>
      </div>
      {signUp && <p className="field-hint" id="password-hint">Use at least 8 characters.</p>}
    </div>
  );
}

function GoogleButton() {
  return (
    <button className="button button-outline google-signin" id="google-signin" type="button" disabled>
      <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z" />
        <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z" />
        <path fill="#FBBC05" d="M12.6 27.7a12 12 0 0 1 0-7.4V15H5.8a20 20 0 0 0 0 18l6.8-5.3Z" />
        <path fill="#EA4335" d="M24 11.9c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 5.8 29.5 4 24 4A20 20 0 0 0 5.8 15l6.8 5.3c1.6-4.8 6.1-8.4 11.4-8.4Z" />
      </svg>
      Continue with Google
    </button>
  );
}
