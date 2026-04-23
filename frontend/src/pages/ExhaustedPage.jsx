import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Importing generated assets
import aiHelpImg from '../assets/exhausted-ai-help.png';
import strangerHelpImg from '../assets/exhausted-stranger-help.png';

import understandingExhaustionImg from '../assets/understanding-exhaustion.png';
import checkInImg from '../assets/check-in-exhaustion.png';
// Using a previously generated high-quality asset for the 6th spot since quota was hit
import resilienceImg from '../assets/motivation-story.png'; 

const ExhaustedPage = () => {
  return (
    <div className="sad-page exhausted-page">
      <Navbar />

      <main className="sad-main">
        {/* 1. Hero Section */}
        <section className="sad-hero" style={{ background: 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)' }}>
          <div className="container hero-container">
            <div className="hero-content">
              <div className="hero-badge" style={{ color: '#7c3aed' }}>Recharge Your Spirit</div>
              <h1>Feeling <span className="gradient-text-alt">Exhausted</span></h1>
              <p className="empathy-text subtitle">
                Honoring your need for rest and finding your way back to energy.
              </p>
              <p className="empathy-text main-desc">
                Exhaustion is more than just being tired; it's a deep, lingering fatigue that rest doesn't always seem to fix. It can feel like your internal battery is drained to zero, making even small tasks feel monumental. This page is a safe space to acknowledge that weight, understand the roots of your fatigue, and learn how to gently refill your reservoir.
              </p>
            </div>
          </div>
        </section>

        <div className="container main-content-flow">
          {/* 2. What Is Fatigue & Understanding */}
          <section className="feature-preview-card glass">
            <div className="feature-preview-content">
              <div className="hero-badge" style={{ color: '#7c3aed' }}>Beyond Tiredness</div>
              <h2>What Is <span className="gradient-text">Fatigue?</span></h2>
              <p>
                Fatigue is a constant state of weariness that impacts your physical, mental, and emotional well-being. Unlike normal tiredness, it doesn't always disappear after a good night's sleep. It can manifest as "brain fog," a lack of motivation, or a feeling of being completely "done."
              </p>
              <p>
                Recognizing fatigue as an emotional and physical signal is crucial. It is your body and mind's way of saying "I need a break."
              </p>
            </div>
            <div className="feature-preview-image">
              <img src={understandingExhaustionImg} alt="Understanding Exhaustion" />
            </div>
          </section>

          {/* 3. Why We Feel Exhausted & 4. Signs */}
          <section className="info-grid">
            <div className="info-card glass">
              <h3>Why We Feel Exhausted</h3>
              <p className="sub-hint">Fatigue often stems from a combination of sources:</p>
              <ul className="styled-list-exhausted">
                <li><strong>Lifestyle Factors:</strong> Poor sleep hygiene, lack of movement, or a diet that causes energy crashes.</li>
                <li><strong>Emotional Weight:</strong> Chronic stress, anxiety, or the process of grieving can be incredibly draining.</li>
                <li><strong>Workplace Burnout:</strong> Long hours, high-pressure environments, or the "always-on" digital culture.</li>
                <li><strong>Physical Health:</strong> Underlying conditions like anemia or viral recovery can sap your strength.</li>
                <li><strong>Mental Load:</strong> The invisible weight of managing life's endless decisions and responsibilities.</li>
              </ul>
            </div>

            <div className="info-card glass">
              <h3>Signs of Exhaustion</h3>
              <p className="sub-hint">Listen to the signals your system is sending:</p>
              <ul className="styled-list-exhausted">
                <li><strong>Physical heaviness:</strong> Aching muscles, headaches, or a constant urge to close your eyes.</li>
                <li><strong>Cognitive Daze:</strong> Difficulty concentrating, memory lapses, or feeling "spread thin."</li>
                <li><strong>Emotional Fragility:</strong> Increased irritability, a sense of apathy, or feeling overwhelmed by small tasks.</li>
                <li><strong>Sleep Issues:</strong> Feeling "wired but tired" or waking up multiple times during the night.</li>
                <li><strong>Reduced Reflexes:</strong> Slower physical responses and impaired decision-making.</li>
              </ul>
            </div>
          </section>

          {/* 5. Check In With Yourself */}
          <section className="feature-preview-card glass reverse">
            <div className="feature-preview-content">
              <div className="hero-badge" style={{ color: '#7c3aed' }}>Energy Check</div>
              <h2>Check In <span className="gradient-text">With Yourself</span></h2>
              <p>
                Before pushing through, take a moment to assess your current energy level. Honesty with yourself is the first step toward recovery.
              </p>
              <div className="checks-grid">
                <div className="check-item">On a scale of 1-10, how heavy does my body feel right now?</div>
                <div className="check-item">When was the last time I had a full hour of true, digital-free rest?</div>
                <div className="check-item">Am I running on caffeine, adrenaline, or actual energy?</div>
                <div className="check-item">What is one thing I can take off my plate today?</div>
              </div>
            </div>
            <div className="feature-preview-image">
              <img src={checkInImg} alt="Energy Check" />
            </div>
          </section>

          {/* 6. Burnout & 7. Reassurance */}
          <section className="info-grid">
            <div className="info-card glass">
              <h3>The Reality of Burnout</h3>
              <p className="empathy-text">
                Burnout isn't just "working a lot." It's a state of emotional, physical, and mental exhaustion caused by excessive and prolonged stress. It happens when you feel overwhelmed, emotionally drained, and unable to meet constant demands. It's okay to admit that you've reached your limit.
              </p>
            </div>
            <div className="info-card glass" style={{ background: '#f5f3ff' }}>
              <h3>Rest Is Productive</h3>
              <p className="empathy-text" style={{ color: '#6d28d9' }}>
                In a world that prizes "busy," choosing to rest is a radical act of self-care. Your value is not defined by your productivity. Giving yourself permission to stop is how you find the strength to start again.
              </p>
            </div>
          </section>

          {/* 8. Recovery Strategies */}
          <section className="breathing-section glass">
            <div className="section-head">
              <h2>Strategies for Recovery</h2>
              <p>Gentle steps to help you rebuild your energy reserves.</p>
            </div>
            <div className="kindness-wrap-container">
              <div className="check-item"><strong>Digital Detox:</strong> Shut down screens at least one hour before bed.</div>
              <div className="check-item"><strong>Gentle Movement:</strong> A slow 10-minute walk can help clear your head.</div>
              <div className="check-item"><strong>Saying 'No':</strong> Protect your energy by setting firm boundaries.</div>
              <div className="check-item"><strong>Hydration & Fuel:</strong> Focus on whole foods and plenty of water.</div>
              <div className="check-item"><strong>Nature Time:</strong> Spend time outdoors to lower cortisol levels and reset.</div>
            </div>
          </section>

          {/* 9. Motivation & Stories */}
          <section className="feature-preview-card glass">
            <div className="feature-preview-content">
              <div className="hero-badge" style={{ color: '#7c3aed' }}>Inspiration</div>
              <h2>The Empty <span className="gradient-text">Reservoir</span></h2>
              <p>
                Imagine yourself as a deep mountain lake. For too long, you've been letting the water out through many different pipes—work, family, stress, social obligations—while the rain has stopped falling. The lake has become shallow, and the shore is dry. 
              </p>
              <p>
                Recovery is not about "fixing" the lake; it's about closing the pipes for a while and letting the rain fall. It's about letting the water rise naturally, until you are deep and clear once again.
              </p>
              <div className="checks-grid" style={{ marginTop: '2rem' }}>
                <div className="check-item" style={{ borderStyle: 'dotted', borderColor: '#a78bfa', color: '#7c3aed' }}>"I give myself permission to do nothing today."</div>
                <div className="check-item" style={{ borderStyle: 'dotted', borderColor: '#a78bfa', color: '#7c3aed' }}>"Rest is a requirement, not a reward."</div>
                <div className="check-item" style={{ borderStyle: 'dotted', borderColor: '#a78bfa', color: '#7c3aed' }}>"Slow progress is still progress."</div>
              </div>
            </div>
            <div className="feature-preview-image">
              <img src={resilienceImg} alt="The Refilling Reservoir" />
            </div>
          </section>

          {/* Service refined sections */}
          <section className="service-refinements">
            {/* AI Help */}
            <div className="feature-preview-card glass">
              <div className="feature-preview-content">
                <div className="hero-badge" style={{ color: '#7c3aed' }}>Gentle Guidance</div>
                <h2>Guided Recharge with <span className="gradient-text">AI Support</span></h2>
                <p>
                  Too tired to even think about self-care? Our AI can help you create a simple, low-energy recovery plan. From sleep hygiene tips to gentle mindfulness prompts, we're here to help you get started.
                </p>
                <Link to="/ai-doctor" className="cta-btn primary" style={{ background: '#7c3aed' }}>Start Recovery Chat</Link>
              </div>
              <div className="feature-preview-image">
                <img src={aiHelpImg} alt="AI Support" />
              </div>
            </div>

            {/* Stranger Help */}
            <div className="feature-preview-card glass reverse">
              <div className="feature-preview-content">
                <div className="hero-badge" style={{ color: '#7c3aed' }}>Shared Weight</div>
                <h2>Vent Safely with <span className="gradient-text">Others</span></h2>
                <p>
                  Sometimes the most exhausting thing is pretending you're okay. Join a safe, anonymous session with others who are feeling the same burnout. Share your frustrations and find strength in shared understanding.
                </p>
                <Link to="/talk-to-strangers" className="cta-btn primary" style={{ background: '#7c3aed' }}>Find Your Community</Link>
              </div>
              <div className="feature-preview-image">
                <img src={strangerHelpImg} alt="Talk To Strangers" />
              </div>
            </div>


          </section>

          {/* 10. Helpful Resources */}
          <section className="info-card glass" style={{ width: '100%' }}>
            <h3>Educational Resources</h3>
            <p className="sub-hint">Explore medical and psychological guides on fatigue:</p>
            <ul className="styled-list-exhausted">
              <li><a href="https://my.clevelandclinic.org/health/symptoms/21206-fatigue" target="_blank" rel="noopener noreferrer">Cleveland Clinic: Fatigue Causes & Treatment</a></li>
              <li><a href="https://www.webmd.com/balance/how-tired-is-too-tired" target="_blank" rel="noopener noreferrer">WebMD: How Tired Is Too Tired?</a></li>
              <li><a href="https://www.betterhealth.vic.gov.au/health/conditionsandtreatments/fatigue" target="_blank" rel="noopener noreferrer">Better Health: Understanding and Diagnosing Fatigue</a></li>
              <li><a href="https://en.wikipedia.org/wiki/Fatigue_(medical)" target="_blank" rel="noopener noreferrer">The Medical Background of Fatigue (Wikipedia)</a></li>
            </ul>
          </section>

          <p className="page-disclaimer">
            Disclaimer: The information provided above is for educational purposes and is not a substitute for professional medical advice, diagnosis, or treatment. Chronic fatigue can be a sign of underlying medical conditions. Please consult a healthcare professional.
          </p>
        </div>
      </main>

      <Footer />

      <style jsx>{`
        .sad-page { min-height: 100vh; overflow-x: hidden; }
        .sad-hero { padding: 10rem 0 6rem; margin-bottom: 2rem; }
        .hero-container { max-width: 1200px; margin: 0 auto; padding: 0 1.5rem; }
        .hero-content { max-width: 850px; }
        .hero-badge { display: inline-block; padding: 0.5rem 1.25rem; background: white; color: var(--primary); border-radius: 100px; font-weight: 700; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 2rem; box-shadow: var(--shadow-sm); }
        .hero-content h1 { font-size: 5rem; font-weight: 800; margin-bottom: 1.5rem; letter-spacing: -0.04em; }
        
        .gradient-text-alt { 
          background: linear-gradient(90deg, #7c3aed, #a78bfa);
          -webkit-background-clip: text; 
          background-clip: text;
          -webkit-text-fill-color: transparent; 
        }
        .gradient-text { 
          background: linear-gradient(90deg, #7c3aed, #a78bfa);
          -webkit-background-clip: text; 
          background-clip: text;
          -webkit-text-fill-color: transparent; 
        }

        .subtitle { font-size: 1.75rem; font-weight: 600; color: var(--neutral-800); margin-bottom: 2rem; line-height: 1.3; }
        .main-desc { font-size: 1.25rem; color: var(--neutral-600); line-height: 1.8; }
        
        .main-content-flow { display: flex; flex-direction: column; gap: 6rem; padding-bottom: 10rem; }

        .feature-preview-card { display: flex; align-items: center; gap: 5rem; padding: 4rem; border-radius: 60px; transition: all 0.4s; }
        .feature-preview-card.reverse { flex-direction: row-reverse; }
        .feature-preview-content { flex: 1.2; }
        .feature-preview-content h2 { font-size: 3.5rem; font-weight: 800; margin-bottom: 2rem; letter-spacing: -0.04em; }
        .feature-preview-content p { font-size: 1.25rem; color: var(--neutral-600); line-height: 1.7; margin-bottom: 2rem; }
        .feature-preview-image { flex: 0.8; }
        .feature-preview-image img { width: 100%; border-radius: 40px; box-shadow: var(--shadow-xl); }

        .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; }
        .info-card { padding: 4rem; border-radius: 40px; }
        .info-card h3 { font-size: 2.25rem; margin-bottom: 2rem; font-weight: 800; letter-spacing: -0.02em; }
        
        .styled-list-exhausted { list-style: none; display: flex; flex-direction: column; gap: 1.5rem; }
        .styled-list-exhausted li { padding-left: 2.5rem; position: relative; color: var(--neutral-600); font-size: 1.15rem; line-height: 1.6; }
        .styled-list-exhausted li::before { content: '→'; position: absolute; left: 0; color: #7c3aed; font-weight: 700; }
        .styled-list-exhausted a { color: #7c3aed; text-decoration: none; font-weight: 700; }
        .styled-list-exhausted a:hover { text-decoration: underline; }
        
        .sub-hint { margin-bottom: 2rem; color: var(--neutral-500); font-size: 1.1rem; font-style: italic; }
        
        .checks-grid { display: flex; flex-direction: column; gap: 1.5rem; }
        .check-item { padding: 1.5rem 2.5rem; background: white; border-radius: 20px; border: 1px solid var(--neutral-100); font-size: 1.15rem; box-shadow: var(--shadow-sm); color: var(--neutral-700); font-weight: 600; }

        .breathing-section { padding: 6rem 3rem; border-radius: 50px; text-align: center; }
        .section-head h2 { font-size: 3.5rem; font-weight: 800; margin-bottom: 1.5rem; }
        .section-head p { color: var(--neutral-600); margin-bottom: 4rem; font-size: 1.35rem; }
        .kindness-wrap-container { display: flex; flex-wrap: wrap; gap: 2rem; justify-content: center; }
        .kindness-wrap-container .check-item { flex: 1 1 300px; text-align: left; }

        .service-refinements { display: flex; flex-direction: column; gap: 4rem; }

        .cta-btn { padding: 1.25rem 2.75rem; border-radius: 20px; font-weight: 700; font-size: 1.2rem; transition: all 0.3s ease; text-decoration: none; display: inline-block; }
        .cta-btn.primary { color: white; box-shadow: var(--shadow-xl); }
        .cta-btn.primary:hover { transform: translateY(-5px); filter: brightness(1.1); }

        .page-disclaimer { text-align: center; color: var(--neutral-400); font-size: 1rem; max-width: 900px; margin: 0 auto; line-height: 1.7; padding: 4rem 1.5rem 0; border-top: 1px solid var(--neutral-100); }

        @media (max-width: 1100px) {
          .feature-preview-card, .feature-preview-card.reverse { flex-direction: column; text-align: center; gap: 3rem; }
          .info-grid { grid-template-columns: 1fr; }
          .hero-content h1 { font-size: 3.75rem; }
          .feature-preview-content h2 { font-size: 2.75rem; }
        }
      `}</style>
    </div>
  );
};

export default ExhaustedPage;
