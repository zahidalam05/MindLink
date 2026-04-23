import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Importing generated assets
import aiHelpImg from '../assets/ai-help.png';
import strangerHelpImg from '../assets/stranger-help.png';

import understandingSadnessImg from '../assets/understanding-sadness.png';
import checkInImg from '../assets/check-in.png';
import motivationStoryImg from '../assets/motivation-story.png';

const SadPage = () => {
  return (
    <div className="sad-page">
      <Navbar />

      <main className="sad-main">
        {/* 1. Hero Section */}
        <section className="sad-hero">
          <div className="container hero-container">
            <div className="hero-content">
              <div className="hero-badge">A Safe Harbor</div>
              <h1>Feeling <span className="gradient-text-alt">Sad</span></h1>
              <p className="empathy-text subtitle">
                Understanding your emotions is the first step toward healing.
              </p>
              <p className="empathy-text main-desc">
                Sadness is a natural part of the human experience, often acting as a bridge to deeper self-reflection. It is not a sign of weakness, but a signal that something in your life deserves your attention and care. This page is designed to walk with you through these feelings, offering clarity, support, and practical paths forward.
              </p>
            </div>
          </div>
        </section>

        <div className="container main-content-flow">
          {/* 2. What Is Sadness & Understanding */}
          <section className="feature-preview-card glass">
            <div className="feature-preview-content">
              <div className="hero-badge">Core Understanding</div>
              <h2>What Is <span className="gradient-text">Sadness?</span></h2>
              <p>
                Sadness is a complex emotional response to life's many transitions—loss, disappointment, loneliness, or even just the weight of sustained stress. It is a necessary emotion that allows us to process change and integrate our experiences. Rather than something to be "fixed" instantly, sadness is often a space for quiet growth and eventual renewal.
              </p>
              <p>
                Acknowledge that what you are feeling is valid. By giving yourself permission to feel, you begin the journey of transforming that sadness into insight and strength.
              </p>
            </div>
            <div className="feature-preview-image">
              <img src={understandingSadnessImg} alt="Understanding Sadness" />
            </div>
          </section>

          {/* 3. Why We Feel Sad & 4. Signs */}
          <section className="info-grid">
            <div className="info-card glass">
              <h3>Why We Feel Sad</h3>
              <p className="sub-hint">Sadness often stems from various life events and internal shifts:</p>
              <ul className="styled-list">
                <li><strong>Relationship Dynamics:</strong> Conflicts, breakups, or feeling misunderstood by loved ones.</li>
                <li><strong>Grief and Loss:</strong> The deep void left by the loss of people, pets, or even significant life roles.</li>
                <li><strong>Pressure and Stress:</strong> Academic or work burnout where expectations feel overwhelming.</li>
                <li><strong>The Gift of Loneliness:</strong> A pang that reminds us of our need for community and connection.</li>
                <li><strong>Personal Growth:</strong> Disappointments that occur when reality doesn't meet our hopes.</li>
              </ul>
            </div>

            <div className="info-card glass">
              <h3>Signs of Sadness</h3>
              <p className="sub-hint">Emotion often manifests in the body and behavior:</p>
              <ul className="styled-list">
                <li><strong>Physical Heaviness:</strong> Low energy or a literal feeling of weight in the chest.</li>
                <li><strong>Emotional Release:</strong> Frequent crying or a sudden surge of emotions in quiet moments.</li>
                <li><strong>Internal Echoes:</strong> Feeling empty, hopeless, or disconnected from your surroundings.</li>
                <li><strong>Withdrawal:</strong> Losing interest in hobbies and preferring solitude over social interaction.</li>
                <li><strong>Body Rhythms:</strong> Changes in sleep patterns or appetite as the body processes emotion.</li>
              </ul>
            </div>
          </section>

          {/* 5. Check In With Yourself */}
          <section className="feature-preview-card glass reverse">
            <div className="feature-preview-content">
              <div className="hero-badge">Self Reflection</div>
              <h2>Check In <span className="gradient-text">With Yourself</span></h2>
              <p>
                Taking a moment of stillness to ask yourself honest questions can provide profound clarity. Use these prompts as a gentle guide to navigate your current emotional landscape.
              </p>
              <div className="checks-grid">
                <div className="check-item">What key event or thought triggered this heavy feeling?</div>
                <div className="check-item">Have I been meeting my basic needs for sleep and nutrition?</div>
                <div className="check-item">Am I holding back words or tears that need to be expressed?</div>
                <div className="check-item">If this sadness had a voice, what would it be asking for right now?</div>
              </div>
            </div>
            <div className="feature-preview-image">
              <img src={checkInImg} alt="Self Reflection" />
            </div>
          </section>

          {/* 6. Deeper Experiences & 7. Reassurance */}
          <section className="info-grid">
            <div className="info-card glass">
              <h3>Deeper Roots</h3>
              <p className="empathy-text">
                Sometimes sadness isn't about what happened today. It can be rooted in long-term stress, unresolved past memories, or systemic exhaustion. Recognizing these deeper patterns is the first step in seeking more specialized care.
              </p>
            </div>
            <div className="info-card glass" style={{ background: 'var(--primary-light)' }}>
              <h3>It's Okay to Feel</h3>
              <p className="empathy-text" style={{ color: 'var(--neutral-800)' }}>
                Emotions are like weather—they change, they pass, and they serve a purpose. Acknowledging your feelings is not a defeat; it is a profound act of self-honesty and the foundation of emotional health.
              </p>
            </div>
          </section>

          {/* 8. Coping Mechanisms */}
          <section className="breathing-section glass">
            <div className="section-head">
              <h2>Healthy Coping Strategies</h2>
              <p>Small, intentional actions can significantly ease the burden of sadness.</p>
            </div>
            <div className="kindness-wrap-container">
              <div className="check-item"><strong>Community:</strong> Reach out to a friend or mentor you trust.</div>
              <div className="check-item"><strong>Expression:</strong> Journal your thoughts without judgment.</div>
              <div className="check-item"><strong>Nature:</strong> A simple walk can shift your perspective.</div>
              <div className="check-item"><strong>Mindfulness:</strong> Focus purely on your breath for five minutes.</div>
              <div className="check-item"><strong>Creativity:</strong> Listen to or create music that resonates with you.</div>
            </div>
          </section>

          {/* 9. Motivation & Stories */}
          <section className="feature-preview-card glass">
            <div className="feature-preview-content">
              <div className="hero-badge">Inspiration</div>
              <h2>A Story of <span className="gradient-text">Resilience</span></h2>
              <p>
                There was once a lighthouse that stood firm through the darkest of nights and the heaviest of storms. Its light never flickered because it wasn't fueled by the weather outside, but by the fire within. Like that lighthouse, your strength isn't measured by the absence of sadness, but by your ability to keep your light burning even when the waves feel high.
              </p>
              <p>
                Remember, the sun always rises after the longest night. This moment of sadness is a chapter in your story, but it is not the whole book.
              </p>
              <div className="checks-grid" style={{ marginTop: '2rem' }}>
                <div className="check-item" style={{ borderStyle: 'dashed', color: 'var(--primary)' }}>"I am more than my current feelings."</div>
                <div className="check-item" style={{ borderStyle: 'dashed', color: 'var(--primary)' }}>"I deserve peace, care, and healing."</div>
                <div className="check-item" style={{ borderStyle: 'dashed', color: 'var(--primary)' }}>"Every step forward, no matter how small, is progress."</div>
              </div>
            </div>
            <div className="feature-preview-image">
              <img src={motivationStoryImg} alt="Story of Resilience" />
            </div>
          </section>

          {/* Service refined sections */}
          <section className="service-refinements">
            {/* AI Help */}
            <div className="feature-preview-card glass">
              <div className="feature-preview-content">
                <div className="hero-badge">Instant Support</div>
                <h2>Talk to our <span className="gradient-text">AI Guidance</span></h2>
                <p>
                  Sometimes you need a space to vent without the fear of being judged or the weight of a personal conversation. Our AI Specialist is available 24/7 to listen, offer grounding exercises, and provide immediate emotional support.
                </p>
                <Link to="/ai-doctor" className="cta-btn primary">Begin AI Chat</Link>
              </div>
              <div className="feature-preview-image">
                <img src={aiHelpImg} alt="AI Guidance" />
              </div>
            </div>

            {/* Stranger Help */}
            <div className="feature-preview-card glass reverse">
              <div className="feature-preview-content">
                <div className="hero-badge">Shared Experience</div>
                <h2>Connect with <span className="gradient-text">Kind Souls</span></h2>
                <p>
                  There is a unique healing power in talking to someone who is walking a similar path. Share your story anonymously with empathetic strangers who truly understand what it feels like to be where you are.
                </p>
                <Link to="/talk-to-strangers" className="cta-btn primary">Meet Someone New</Link>
              </div>
              <div className="feature-preview-image">
                <img src={strangerHelpImg} alt="Talk To Strangers" />
              </div>
            </div>


          </section>

          {/* 10. Helpful Resources */}
          <section className="info-card glass" style={{ width: '100%' }}>
            <h3>Educational Resources</h3>
            <p className="sub-hint">For further reading and evidence-based information:</p>
            <ul className="styled-list">
              <li><a href="https://en.wikipedia.org/wiki/Sadness" target="_blank" rel="noopener noreferrer">The Psychology of Sadness (Wikipedia)</a></li>
              <li><a href="https://www.betterhealth.vic.gov.au/health/healthyliving/its-okay-to-feel-sad" target="_blank" rel="noopener noreferrer">BetterHealth: Normalizing Sadness</a></li>
              <li><a href="https://www.cdc.gov/howrightnow/emotion/sadness/index.html" target="_blank" rel="noopener noreferrer">CDC: Managing Stress and Sadness</a></li>
              <li><a href="https://www.who.int/news-room/fact-sheets/detail/depression" target="_blank" rel="noopener noreferrer">WHO: Understanding Depression Symptoms</a></li>
            </ul>
          </section>

          <p className="page-disclaimer">
            Disclaimer: The information provided above is for educational purposes and is not a substitute for professional medical advice or diagnosis. If you are experiencing a crisis, please contact your local emergency services immediately.
          </p>
        </div>
      </main>

      <Footer />

      <style jsx>{`
        .sad-page { min-height: 100vh; overflow-x: hidden; }
        .sad-hero { padding: 10rem 0 6rem; background: var(--primary-light); margin-bottom: 2rem; }
        .hero-container { max-width: 1200px; margin: 0 auto; padding: 0 1.5rem; }
        .hero-content { max-width: 850px; }
        .hero-badge { display: inline-block; padding: 0.5rem 1.25rem; background: white; color: var(--primary); border-radius: 100px; font-weight: 700; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 2rem; box-shadow: var(--shadow-sm); }
        .hero-content h1 { font-size: 5rem; font-weight: 800; margin-bottom: 1.5rem; letter-spacing: -0.04em; }
        .gradient-text-alt { background: linear-gradient(90deg, #4f46e5, #a855f7); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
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
        .styled-list { list-style: none; display: flex; flex-direction: column; gap: 1.5rem; }
        .styled-list li { padding-left: 2.5rem; position: relative; color: var(--neutral-600); font-size: 1.15rem; line-height: 1.6; }
        .styled-list li::before { content: '→'; position: absolute; left: 0; color: var(--primary); font-weight: 700; }
        .styled-list a { color: var(--primary); text-decoration: none; font-weight: 700; }
        .styled-list a:hover { text-decoration: underline; }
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
        .cta-btn.primary { background: var(--neutral-900); color: white; box-shadow: var(--shadow-xl); }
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

export default SadPage;
