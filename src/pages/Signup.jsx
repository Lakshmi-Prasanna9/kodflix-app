import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Auth.css';

const Signup = () => {
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || '');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(location.state?.email ? 2 : 1);
  const { signup } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
      setStep(2);
    }
  }, [location.state]);

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setStep(2);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await signup(email, password, name);
      navigate('/browse');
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
        <Link to="/login" className="auth-page__signin">Sign In</Link>
      </nav>

      <div className="auth-page__content">
        {step === 1 ? (
          <div className="auth-form auth-form--signup">
            <h1 className="auth-form__title">Unlimited movies, TV shows and more</h1>
            <p className="auth-form__subtitle">Watch anywhere. Cancel anytime.</p>
            <p className="auth-form__description">
              Ready to watch? Enter your email to create or restart your membership.
            </p>

            {error && (
              <div className="auth-form__error">
                {error}
              </div>
            )}

            <form onSubmit={handleEmailSubmit} className="auth-form__email-form">
              <div className="auth-form__group auth-form__group--inline">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  required
                  className="auth-form__input auth-form__input--large"
                />
                <button type="submit" className="auth-form__button auth-form__button--large">
                  Get Started
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 18l6-6-6-6v12z"/>
                  </svg>
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="auth-form">
            <h1 className="auth-form__title">Create a password to start your membership</h1>
            <p className="auth-form__text">Just a few more steps and you&apos;re done!</p>
            <p className="auth-form__text">We hate paperwork, too.</p>

            {error && (
              <div className="auth-form__error">
                {error}
              </div>
            )}

            <form onSubmit={handleSignup}>
              <div className="auth-form__group">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name"
                  required
                  className="auth-form__input"
                />
              </div>

              <div className="auth-form__group">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  required
                  readOnly
                  className="auth-form__input auth-form__input--readonly"
                />
              </div>

              <div className="auth-form__group">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Add a password"
                  required
                  minLength={6}
                  className="auth-form__input"
                />
              </div>

              <button 
                type="submit" 
                className="auth-form__button"
                disabled={isLoading}
              >
                {isLoading ? 'Creating Account...' : 'Next'}
              </button>
            </form>
          </div>
        )}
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

export default Signup;
