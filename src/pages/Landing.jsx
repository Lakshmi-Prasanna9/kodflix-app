import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Landing.css';

const Landing = () => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      navigate('/signup', { state: { email } });
    }
  };

  return (
    <div className="landing">
      <div className="landing__background">
        <img 
          src="https://assets.nflxext.com/ffe/siteui/vlv3/9d3533b2-0e2b-40b2-95e0-ecd7979cc88b/a3873901-5b7c-46eb-b9fa-12fea5197bd3/IN-en-20240311-popsignuptwoweeks-perspective_alpha_website_large.jpg" 
          alt="Background"
        />
        <div className="landing__overlay"></div>
      </div>

      <nav className="landing__navbar">
        <Link to="/" className="landing__logo">MOVIEFLIX</Link>
        <div className="landing__nav-right">
          <div className="landing__language">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z"/>
            </svg>
            <select>
              <option value="en">English</option>
              <option value="hi">Hindi</option>
            </select>
          </div>
          <Link to="/login" className="landing__signin">Sign In</Link>
        </div>
      </nav>

      <div className="landing__hero">
        <h1 className="landing__title">Unlimited movies, TV shows and more</h1>
        <p className="landing__subtitle">Watch anywhere. Cancel anytime.</p>
        <p className="landing__description">
          Ready to watch? Enter your email to create or restart your membership.
        </p>

        <form onSubmit={handleSubmit} className="landing__form">
          <div className="landing__input-group">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              required
              className="landing__input"
            />
            <button type="submit" className="landing__button">
              Get Started
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 18l6-6-6-6v12z"/>
              </svg>
            </button>
          </div>
        </form>
      </div>

      {/* Features Section */}
      <div className="landing__features">
        <div className="landing__feature">
          <div className="landing__feature-content">
            <h2>Enjoy on your TV</h2>
            <p>Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.</p>
          </div>
          <div className="landing__feature-image">
            <img src="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/tv.png" alt="TV" />
          </div>
        </div>

        <div className="landing__feature landing__feature--reverse">
          <div className="landing__feature-content">
            <h2>Download your shows to watch offline</h2>
            <p>Save your favourites easily and always have something to watch.</p>
          </div>
          <div className="landing__feature-image">
            <img src="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/mobile-0819.jpg" alt="Mobile" />
          </div>
        </div>

        <div className="landing__feature">
          <div className="landing__feature-content">
            <h2>Watch everywhere</h2>
            <p>Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.</p>
          </div>
          <div className="landing__feature-image">
            <img src="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/device-pile-in.png" alt="Devices" />
          </div>
        </div>

        <div className="landing__feature landing__feature--reverse">
          <div className="landing__feature-content">
            <h2>Create profiles for kids</h2>
            <p>Send children on adventures with their favourite characters in a space made just for them—free with your membership.</p>
          </div>
          <div className="landing__feature-image">
            <img src="https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/19OhWN2dO19C9txTON9tvTFtefw/AAAABVr8nYuAg0xDpXDv0VI9HUoH7r2aGp4TKRCsKNQrMwxzTtr-NlwOHeS8bCI2oeZddmu3nMYr3j9MjYhHyjBASb1FaOGYZNYvPBCL.png?r=54d" alt="Kids" />
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="landing__faq">
        <h2>Frequently Asked Questions</h2>
        <div className="landing__faq-list">
          <details className="landing__faq-item">
            <summary>What is MovieFlix?</summary>
            <p>MovieFlix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices.</p>
          </details>
          <details className="landing__faq-item">
            <summary>How much does MovieFlix cost?</summary>
            <p>Watch MovieFlix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649 a month. No extra costs, no contracts.</p>
          </details>
          <details className="landing__faq-item">
            <summary>Where can I watch?</summary>
            <p>Watch anywhere, anytime. Sign in with your MovieFlix account to watch instantly on the web at movieflix.com from your personal computer or on any internet-connected device.</p>
          </details>
          <details className="landing__faq-item">
            <summary>How do I cancel?</summary>
            <p>MovieFlix is flexible. There are no annoying contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.</p>
          </details>
          <details className="landing__faq-item">
            <summary>What can I watch on MovieFlix?</summary>
            <p>MovieFlix has an extensive library of feature films, documentaries, TV shows, anime, award-winning MovieFlix originals, and more. Watch as much as you want, anytime you want.</p>
          </details>
          <details className="landing__faq-item">
            <summary>Is MovieFlix good for kids?</summary>
            <p>The MovieFlix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and films in their own space.</p>
          </details>
        </div>

        <div className="landing__cta">
          <p>Ready to watch? Enter your email to create or restart your membership.</p>
          <form onSubmit={handleSubmit} className="landing__form">
            <div className="landing__input-group">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                required
                className="landing__input"
              />
              <button type="submit" className="landing__button">
                Get Started
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 18l6-6-6-6v12z"/>
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="landing__footer">
        <p>Questions? Call 000-800-919-1694</p>
        <div className="landing__footer-links">
          <a href="#">FAQ</a>
          <a href="#">Help Centre</a>
          <a href="#">Account</a>
          <a href="#">Media Centre</a>
          <a href="#">Investor Relations</a>
          <a href="#">Jobs</a>
          <a href="#">Ways to Watch</a>
          <a href="#">Terms of Use</a>
          <a href="#">Privacy</a>
          <a href="#">Cookie Preferences</a>
          <a href="#">Corporate Information</a>
          <a href="#">Contact Us</a>
          <a href="#">Speed Test</a>
          <a href="#">Legal Notices</a>
          <a href="#">Only on MovieFlix</a>
        </div>
        <div className="landing__language landing__language--footer">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z"/>
          </svg>
          <select>
            <option value="en">English</option>
            <option value="hi">Hindi</option>
          </select>
        </div>
        <p className="landing__footer-brand">MovieFlix India</p>
      </footer>
    </div>
  );
};

export default Landing;
