import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Importing existing assets to maintain consistency
import aiHelpImg from '../assets/ai-help.png';
import strangerHelpImg from '../assets/stranger-help.png';

import understandingLowImg from '../assets/understanding-sadness.png';
import checkInImg from '../assets/check-in.png';
import resilienceImg from '../assets/motivation-story.png';

const LowMoodPage = () => {
  return (
    <div className="sad-page low-mood-page">
      <Navbar />

      <main className="sad-main">
        {/* 1. Hero Section */}
        <section className="sad-hero" style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
          <div className="container hero-container">
            <div className="hero-content">
              <div className="hero-badge" style={{ color: '#0369a1' }}>Gentle Support</div>
              <h1>Feeling <span className="gradient-text-alt">Low</span></h1>
              <p className="empathy-text subtitle">
                Navigating the foggy days with compassion and small, steady steps.
              </p>
              <p className="empathy-text main-desc">
                Low mood can feel like a heavy, gray fog that settles over your day for "no reason at all." It’s that vague sense of being "flat" or disconnected from the things you usually enjoy. This page is a space to acknowledge that feeling, understand its hidden triggers, and learn how gentle lifestyle shifts can help the light break through again.
              </p>
            </div>
          </div>
        </section>

        <div className="container main-content-flow">
          {/* 2. What Is Low Mood & Understanding */}
          <section className="feature-preview-card glass">
            <div className="feature-preview-content">
              <div className="hero-badge" style={{ color: '#0369a1' }}>Emotional Awareness</div>
              <h2>What Is <span className="gradient-text">Low Mood?</span></h2>
              <p>
                Unlike clinical depression which is persistent and severe, a "low mood" is often a temporary emotional dip that lasts a few days or weeks. It might manifest as irritability, tiredness, or a lack of motivation. It’s your system’s way of saying it needs a period of low-power mode to process stress or recover from a busy period.
              </p>
              <p>
                By recognizing low mood as a normal part of the human experience, you can stop the cycle of "feeling bad about feeling bad" and start focusing on gentle self-care.
              </p>
            </div>
            <div className="feature-preview-image">
              <img src={understandingLowImg} alt="Understanding Low Mood" />
            </div>
          </section>

          {/* 3. Why We Feel Low & 4. Low Mood vs Depression */}
          <section className="info-grid">
            <div className="info-card glass">
              <h3>Common Causes</h3>
              <p className="sub-hint">Sometimes low mood whispers its reasons:</p>
              <ul className="styled-list-low">
                <li><strong>Lifestyle Factors:</strong> Lack of sleep, poor nutrition, or not enough natural sunlight.</li>
                <li><strong>Suppressed Feelings:</strong> Pushing down stress or grief until it manifests as a flat "meh" feeling.</li>
                <li><strong>Hormonal Shifts:</strong> Natural body-based changes that impact brain chemistry.</li>
                <li><strong>Seasonal Dips:</strong> Many people feel lower as the days get shorter and darker.</li>
                <li><strong>Life Transitions:</strong> Even positive changes can be emotionally draining and cause a temporary dip.</li>
              </ul>
            </div>

            <div className="info-card glass">
              <h3>Low Mood vs. Depression</h3>
              <p className="sub-hint">Knowing when to seek extra support is vital:</p>
              <ul className="styled-list-low">
                <li><strong>Low Mood:</strong> Usually improves within 2 weeks; often lifted by exercise or talking to friends.</li>
                <li><strong>Depression:</strong> Persistent sadness lasting over 2 weeks; interferes with your ability to eat, sleep, or work.</li>
                <li><strong>Impact:</strong> Low mood is an "uncomfortable visitor," whereas depression can feel like a "permanent resident."</li>
                <li><strong>Response:</strong> Low mood responds well to lifestyle shifts. Depression often requires professional therapy.</li>
              </ul>
            </div>
          </section>

          {/* 5. Self-Check In */}
          <section className="feature-preview-card glass reverse">
            <div className="feature-preview-content">
              <div className="hero-badge" style={{ color: '#0369a1' }}>Daily Assessment</div>
              <h2>Check In <span className="gradient-text">With Your Body</span></h2>
              <p>
                When your mind feels flat, your body often holds the clues. Take a moment to scan your physical needs before trying to "fix" your mood.
              </p>
              <div className="checks-grid">
                <div className="check-item">Have I had a full glass of water in the last two hours?</div>
                <div className="check-item">Have I spent at least 10 minutes near a window or outdoors today?</div>
                <div className="check-item">Am I holding tension in my jaw, shoulders, or stomach?</div>
                <div className="check-item">When was the last time I moved my body, even just to stretch?</div>
              </div>
            </div>
            <div className="feature-preview-image">
              <img src={checkInImg} alt="Daily Check-In" />
            </div>
          </section>

          {/* 6. Small Steps & 7. Reassurance */}
          <section className="info-grid">
            <div className="info-card glass">
              <h3>The Power of Small Steps</h3>
              <p className="empathy-text">
                When motivation is low, don't try to climb a mountain. Focus on one "micro-goal": make your bed, take a 5-minute shower, or text one friend. These small wins signal to your brain that you are still in control, slowly building the momentum needed to lift the fog.
              </p>
            </div>
            <div className="info-card glass" style={{ background: '#f0f9ff' }}>
              <h3>It's Okay to Be 'Flat'</h3>
              <p className="empathy-text" style={{ color: '#0369a1' }}>
                You don't need to be productive or positive every single day. Allow yourself to be in "battery saver mode" without judgment. This dip is not a failure; it is a period of rest before your energy naturally returns.
              </p>
            </div>
          </section>

          {/* 8. Recovery Strategies */}
          <section className="breathing-section glass">
            <div className="section-head">
              <h2>Gentle Recovery Strategies</h2>
              <p>Simple shifts to help improve your emotional well-being.</p>
            </div>
            <div className="kindness-wrap-container">
              <div className="check-item"><strong>Talk It Out:</strong> Honesty with a friend can often break the isolation of low mood.</div>
              <div className="check-item"><strong>Gentle Movement:</strong> A short walk in nature helps regulate stress hormones.</div>
              <div className="check-item"><strong>Limit Depressants:</strong> Reduce alcohol and monitor social media use which can drain mood.</div>
              <div className="check-item"><strong>Sunlight:</strong> 15 minutes of morning light can help reset your internal clock.</div>
              <div className="check-item"><strong>Mindfulness:</strong> Focus on the present moment rather than worrying about the future.</div>
            </div>
          </section>

          {/* 9. Motivation & Stories */}
          <section className="feature-preview-card glass">
            <div className="feature-preview-content">
              <div className="hero-badge" style={{ color: '#0369a1' }}>Inspiration</div>
              <h2>The Passing <span className="gradient-text">Cloud</span></h2>
              <p>
                Imagine your mind as a vast, clear blue sky. Your emotions—the sadness, the flatness, the joy—are like clouds passing through. Some are light and wispy; others are dark and heavy with rain. They might stay for an hour or a few days. 
              </p>
              <p>
                But remember: No matter how big the dark cloud is, it is not the sky. The sky remains steady, expansive, and clear behind it. The cloud will eventually be carried away by the wind, and the sun will show itself again. You are the sky, not the clouds.
              </p>
              <div className="checks-grid" style={{ marginTop: '2rem' }}>
                <div className="check-item" style={{ borderStyle: 'dotted', borderColor: '#7dd3fc', color: '#0369a1' }}>"Today is a low-power day, and that is okay."</div>
                <div className="check-item" style={{ borderStyle: 'dotted', borderColor: '#7dd3fc', color: '#0369a1' }}>"I am reaching out instead of retreating."</div>
                <div className="check-item" style={{ borderStyle: 'dotted', borderColor: '#7dd3fc', color: '#0369a1' }}>"My feelings are temporary; my resilience is permanent."</div>
              </div>
            </div>
            <div className="feature-preview-image">
              <img src={resilienceImg} alt="The Passing Cloud" />
            </div>
          </section>

          {/* Service refined sections */}
          <section className="service-refinements">
            {/* AI Help */}
            <div className="feature-preview-card glass">
              <div className="feature-preview-content">
                <div className="hero-badge" style={{ color: '#0369a1' }}>Mood Tracking</div>
                <h2>Lift the Fog with <span className="gradient-text">AI Support</span></h2>
                <p>
                  Not sure why you're feeling down? Our AI can help you track your mood and identify hidden triggers in your daily routine. Get personalized self-care prompts and gentle reminders to stay connected to your needs.
                </p>
                <Link to="/ai-doctor" className="cta-btn primary" style={{ background: '#0369a1' }}>Start Mood Check</Link>
              </div>
              <div className="feature-preview-image">
                <img src={aiHelpImg} alt="AI Support" />
              </div>
            </div>

            {/* Stranger Help */}
            <div className="feature-preview-card glass reverse">
              <div className="feature-preview-content">
                <div className="hero-badge" style={{ color: '#0369a1' }}>Shared Connection</div>
                <h2>Break Isolation with <span className="gradient-text">Peer Support</span></h2>
                <p>
                  Sometimes the hardest part of a low mood is the feeling that you're alone. Join an anonymous circle and realize that many others are feeling the same "gray" today. Share small wins and find comfort in shared silence.
                </p>
                <Link to="/talk-to-strangers" className="cta-btn primary" style={{ background: '#0369a1' }}>Connect Anonymously</Link>
              </div>
              <div className="feature-preview-image">
                <img src={strangerHelpImg} alt="Talk To Strangers" />
              </div>
            </div>


          </section>

          {/* 10. Helpful Resources */}
          <section className="info-card glass" style={{ width: '100%' }}>
            <h3>Educational Resources</h3>
            <p className="sub-hint">Deepen your understanding with these professional guides:</p>
            <ul className="styled-list-low">
              <li><a href="https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/low-mood-sadness-depression/" target="_blank" rel="noopener noreferrer">NHS: Low Mood, Sadness and Depression Guide</a></li>
              <li><a href="https://www.medicalnewstoday.com/articles/sad-for-no-reason" target="_blank" rel="noopener noreferrer">Medical News Today: Feeling Sad for No Reason</a></li>
              <li><a href="https://www.cherrytreetherapycentre.co.uk/why-do-i-feel-low-even-when-nothings-wrong/" target="_blank" rel="noopener noreferrer">Cherry Tree: Why Do I Feel Low When Life Is Fine?</a></li>
              <li><a href="https://en.wikipedia.org/wiki/Mood_(psychology)" target="_blank" rel="noopener noreferrer">The Psychology of Mood (Wikipedia)</a></li>
            </ul>
          </section>

          <p className="page-disclaimer">
            Disclaimer: The information provided above is for educational purposes and is not a substitute for professional medical advice, diagnosis, or treatment. If your low mood lasts longer than two weeks or if you are having thoughts of self-harm, please contact a healthcare professional or emergency services immediately.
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
          background: linear-gradient(90deg, #0284c7, #38bdf8);
          -webkit-background-clip: text; 
          background-clip: text;
          -webkit-text-fill-color: transparent; 
        }

        .gradient-text { 
          background: linear-gradient(90deg, #0284c7, #38bdf8);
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
        
        .styled-list-low { list-style: none; display: flex; flex-direction: column; gap: 1.5rem; }
        .styled-list-low li { padding-left: 2.5rem; position: relative; color: var(--neutral-600); font-size: 1.15rem; line-height: 1.6; }
        .styled-list-low li::before { content: '→'; position: absolute; left: 0; color: #0284c7; font-weight: 700; }
        .styled-list-low a { color: #0284c7; text-decoration: none; font-weight: 700; }
        .styled-list-low a:hover { text-decoration: underline; }
        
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

export default LowMoodPage;
