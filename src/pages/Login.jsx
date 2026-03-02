import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-page__background">
        <img 
          src="https://assets.nflxext.com/ffe/siteui/vlv3/9d3533b2-0e2b-40b2-95e0-ecd7979cc88b/a3873901-5b7c-46eb-b9fa-12fea5197bd3/IN-en-20240311-popsignuptwoweeks-perspective_alpha_website_large.jpg" 
          alt="Background"
        />
        <div className="auth-page__overlay"></div>
      </div>

      <nav className="auth-page__navbar">
        <Link to="/" className="auth-page__logo">MOVIEFLIX</Link>
      </nav>

      <div className="auth-page__content">
        <div className="auth-form">
          <h1 className="auth-form__title">Sign In</h1>
          
          {error && (
            <div className="auth-form__error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="auth-form__group">
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email or phone number"
                required
                className="auth-form__input"
              />
            </div>

            <div className="auth-form__group">
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                className="auth-form__input"
              />
            </div>

            <button 
              type="submit" 
              className="auth-form__button"
              disabled={isLoading}
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </button>

            <div className="auth-form__options">
              <label className="auth-form__remember">
                <input type="checkbox" defaultChecked />
                <span>Remember me</span>
              </label>
              <Link to="#" className="auth-form__help">Need help?</Link>
            </div>
          </form>

          <div className="auth-form__footer">
            <p className="auth-form__signup">
              New to MovieFlix?{' '}
              <Link to="/signup" className="auth-form__link">Sign up now</Link>
            </p>
            
            <p className="auth-form__recaptcha">
              This page is protected by Google reCAPTCHA to ensure you&apos;re not a bot.{''}
              <Link to="#" className="auth-form__link"> Learn more</Link>
            </p>
          </div>
        </div>
      </div>

      <footer className="auth-page__footer">
        <div className="auth-page__footer-content">
          <p className="auth-page__footer-title">Questions? Call 000-800-919-1694</p>
          <div className="auth-page__footer-links">
            <Link to="#">FAQ</Link>
            <Link to="#">Help Centre</Link>
            <Link to="#">Terms of Use</Link>
            <Link to="#">Privacy</Link>
            <Link to="#">Cookie Preferences</Link>
            <Link to="#">Corporate Information</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Login;
