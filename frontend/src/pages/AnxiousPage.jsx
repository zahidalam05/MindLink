import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Importing generated assets
import aiHelpImg from '../assets/anxious-ai-help.png';
import strangerHelpImg from '../assets/anxious-stranger-help.png';

import understandingAnxietyImg from '../assets/understanding-anxiety.png';
import checkInImg from '../assets/check-in-anxiety.png';
import resilienceImg from '../assets/anxiety-resilience.png';

const AnxiousPage = () => {
  return (
    <div className="sad-page anxious-page">
      <Navbar />

      <main className="sad-main">
        {/* 1. Hero Section */}
        <section className="sad-hero" style={{ background: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)' }}>
          <div className="container hero-container">
            <div className="hero-content">
              <div className="hero-badge" style={{ color: '#0d9488' }}>Find Your Center</div>
              <h1>Feeling <span className="gradient-text-alt">Anxious</span></h1>
              <p className="empathy-text subtitle">
                Transitioning from a restless mind to a place of steady calm.
              </p>
              <p className="empathy-text main-desc">
                Anxiety is like a persistent wind—sometimes a gentle breeze of worry, other times a gale of panic. It is your body's way of trying to protect you, but sometimes the alarm stays on longer than needed. This page is here to help you understand those signals, find grounding techniques, and navigate your way back to tranquility.
              </p>
            </div>
          </div>
        </section>

        <div className="container main-content-flow">
          {/* 2. What Is Anxiety & Understanding */}
          <section className="feature-preview-card glass">
            <div className="feature-preview-content">
              <div className="hero-badge" style={{ color: '#0d9488' }}>Core Understanding</div>
              <h2>What Is <span className="gradient-text">Anxiety?</span></h2>
              <p>
                Anxiety is a common emotional response to stress or perceived danger. While everyone feels anxious at times, anxiety disorders involve fear and worry that are intense, excessive, and persistent. It often manifests as a "fight or flight" response that doesn't shut off, leading to physical tension and persistent mental loops.
              </p>
              <p>
                Acknowledging your anxiety is the first step in managing it. By observing your thoughts without judgment, you can begin to loosen the grip that worry has on your daily life.
              </p>
            </div>
            <div className="feature-preview-image">
              <img src={understandingAnxietyImg} alt="Understanding Anxiety" />
            </div>
          </section>

          {/* 3. Why We Feel Anxious & 4. Signs */}
          <section className="info-grid">
            <div className="info-card glass">
              <h3>Why We Feel Anxious</h3>
              <p className="sub-hint">Anxiety can be triggered by a combination of factors:</p>
              <ul className="styled-list">
                <li><strong>Environmental Stressors:</strong> Work deadlines, financial pressures, or significant life transitions.</li>
                <li><strong>Genetics and Biology:</strong> A family history of anxiety or differences in brain chemistry.</li>
                <li><strong>Physical Health:</strong> Underlying health conditions or even excessive caffeine intake.</li>
                <li><strong>Learned Behaviors:</strong> Past experiences where worry was a primary coping mechanism.</li>
                <li><strong>Uncertainty:</strong> The natural human difficulty with not knowing what the future holds.</li>
              </ul>
            </div>

            <div className="info-card glass">
              <h3>Signs of Anxiety</h3>
              <p className="sub-hint">Anxiety speaks through both the mind and the body:</p>
              <ul className="styled-list">
                <li><strong>Physical Response:</strong> Racing heart, sweating, trembling, or feeling lightheaded.</li>
                <li><strong>Restlessness:</strong> An inability to sit still or a constant feeling of being "on edge."</li>
                <li><strong>Cognitive Loops:</strong> Intrusive thoughts, overthinking the past, or fearing the worst for the future.</li>
                <li><strong>Avoidance:</strong> Steering clear of places or social situations that might trigger discomfort.</li>
                <li><strong>Sleep Disruptions:</strong> Difficulty falling asleep because the mind won't stop racing.</li>
              </ul>
            </div>
          </section>

          {/* 5. Check In With Yourself */}
          <section className="feature-preview-card glass reverse">
            <div className="feature-preview-content">
              <div className="hero-badge" style={{ color: '#0d9488' }}>Grounding Check</div>
              <h2>Check In <span className="gradient-text">With Yourself</span></h2>
              <p>
                When the world feels like it's spinning too fast, grounding exercises can bring you back to the present moment. Try asking yourself these questions to settle your energy.
              </p>
              <div className="checks-grid">
                <div className="check-item">Am I breathing deeply into my belly, or is my breath shallow?</div>
                <div className="check-item">What are three things I can see, hear, and feel right now?</div>
                <div className="check-item">Is this worry based on a current fact or a future "what if"?</div>
                <div className="check-item">Have I had too much caffeine or too little sleep today?</div>
              </div>
            </div>
            <div className="feature-preview-image">
              <img src={checkInImg} alt="Grounding Check" />
            </div>
          </section>

          {/* 6. Panic Attacks & 7. Reassurance */}
          <section className="info-grid">
            <div className="info-card glass">
              <h3>Understanding Panic</h3>
              <p className="empathy-text">
                A panic attack is a sudden surge of overwhelming fear that comes without warning. While frightening, they are not dangerous and usually pass within 5 to 30 minutes. Focus on slow, steady breaths and remind yourself that the feeling is temporary.
              </p>
            </div>
            <div className="info-card glass" style={{ background: '#f0fdfa' }}>
              <h3>You Are Resilient</h3>
              <p className="empathy-text" style={{ color: '#0f766e' }}>
                Your mind is trying to keep you safe, even if it's overdoing it. Be gentle with yourself. You have navigated difficult moments before, and you have the strength to navigate this one too.
              </p>
            </div>
          </section>

          {/* 8. Coping Mechanisms */}
          <section className="breathing-section glass">
            <div className="section-head">
              <h2>Anxiety Relief Strategies</h2>
              <p>Practical tools to help you lower the volume of your anxiety.</p>
            </div>
            <div className="kindness-wrap-container">
              <div className="check-item"><strong>4-7-8 Breathing:</strong> Inhale 4s, Hold 7s, Exhale 8s.</div>
              <div className="check-item"><strong>Move Your Body:</strong> A short walk or yoga flow can burn off nervous energy.</div>
              <div className="check-item"><strong>Limit Triggers:</strong> Reduce caffeine and limit time on distressing news or social media.</div>
              <div className="check-item"><strong>Focus on Facts:</strong> Challenge anxious thoughts with objective evidence.</div>
              <div className="check-item"><strong>Routine:</strong> Stick to regular eating and sleeping habits to stabilize your system.</div>
            </div>
          </section>

          {/* 9. Motivation & Stories */}
          <section className="feature-preview-card glass">
            <div className="feature-preview-content">
              <div className="hero-badge" style={{ color: '#0d9488' }}>Inspiration</div>
              <h2>The Calm <span className="gradient-text">Anchor</span></h2>
              <p>
                Imagine your mind is the surface of the ocean—restless, choppy, and filled with whitecaps of worry. But deep below, the water is cool, still, and silent. At the very bottom lies an anchor, heavy and unshakable. When the storms of anxiety howl above, you can descend to that quiet place. You are not the storm; you are the ocean that contains it.
              </p>
              <p>
                No matter how loud the thoughts become, your core remains steady. You are the anchor in your own life.
              </p>
              <div className="checks-grid" style={{ marginTop: '2rem' }}>
                <div className="check-item" style={{ borderStyle: 'dotted', borderColor: '#2dd4bf', color: '#0d9488' }}>"I am safe in this moment."</div>
                <div className="check-item" style={{ borderStyle: 'dotted', borderColor: '#2dd4bf', color: '#0d9488' }}>"This feeling is uncomfortable, but it is not dangerous."</div>
                <div className="check-item" style={{ borderStyle: 'dotted', borderColor: '#2dd4bf', color: '#0d9488' }}>"I can handle one minute at a time."</div>
              </div>
            </div>
            <div className="feature-preview-image">
              <img src={resilienceImg} alt="The Calm Anchor" />
            </div>
          </section>

          {/* Service refined sections */}
          <section className="service-refinements">
            {/* AI Help */}
            <div className="feature-preview-card glass">
              <div className="feature-preview-content">
                <div className="hero-badge" style={{ color: '#0d9488' }}>Instant Relief</div>
                <h2>Guided Calm with <span className="gradient-text">AI Support</span></h2>
                <p>
                  When your mind is racing at 3 AM, our AI specialist is here to guide you through grounding exercises, mindful breathing, and cognitive reframing. Get instant tools to bring your anxiety levels down.
                </p>
                <Link to="/ai-doctor" className="cta-btn primary" style={{ background: '#0d9488' }}>Start Calming Chat</Link>
              </div>
              <div className="feature-preview-image">
                <img src={aiHelpImg} alt="AI Support" />
              </div>
            </div>

            {/* Stranger Help */}
            <div className="feature-preview-card glass reverse">
              <div className="feature-preview-content">
                <div className="hero-badge" style={{ color: '#0d9488' }}>Mutual Support</div>
                <h2>Share the Weight with <span className="gradient-text">Others</span></h2>
                <p>
                  Sometimes the best medicine for a worried heart is knowing you're not alone. Connect anonymously with others who understand the physical and mental toll of anxiety and find comfort in shared experiences.
                </p>
                <Link to="/talk-to-strangers" className="cta-btn primary" style={{ background: '#0d9488' }}>Join a Safe Space</Link>
              </div>
              <div className="feature-preview-image">
                <img src={strangerHelpImg} alt="Talk To Strangers" />
              </div>
            </div>


          </section>

          {/* 10. Helpful Resources */}
          <section className="info-card glass" style={{ width: '100%' }}>
            <h3>Educational Resources</h3>
            <p className="sub-hint">Deepen your understanding with these trusted guides:</p>
            <ul className="styled-list">
              <li><a href="https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders" target="_blank" rel="noopener noreferrer">WHO: Comprehensive Guide on Anxiety Disorders</a></li>
              <li><a href="https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anxiety-fear-panic/" target="_blank" rel="noopener noreferrer">NHS: Coping with Anxiety, Fear and Panic</a></li>
              <li><a href="https://www.mind.org.uk/information-support/types-of-mental-health-problems/anxiety-and-panic-attacks/causes/" target="_blank" rel="noopener noreferrer">Mind UK: Causes and Triggers of Anxiety</a></li>
              <li><a href="https://en.wikipedia.org/wiki/Anxiety" target="_blank" rel="noopener noreferrer">The Science of Anxiety (Wikipedia)</a></li>
            </ul>
          </section>

          <p className="page-disclaimer">
            Disclaimer: The information provided above is for educational purposes and is not a substitute for professional medical advice, diagnosis, or treatment. If you are experiencing a severe panic attack or mental health crisis, please contact emergency services immediately.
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
          background: linear-gradient(90deg, #0d9488, #2dd4bf);
          -webkit-background-clip: text; 
          background-clip: text;
          -webkit-text-fill-color: transparent; 
        }
        .gradient-text { 
          background: linear-gradient(90deg, #0d9488, #2dd4bf);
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
        .styled-list { list-style: none; display: flex; flex-direction: column; gap: 1.5rem; }
        .styled-list li { padding-left: 2.5rem; position: relative; color: var(--neutral-600); font-size: 1.15rem; line-height: 1.6; }
        .styled-list li::before { content: '→'; position: absolute; left: 0; color: #0d9488; font-weight: 700; }
        .styled-list a { color: #0d9488; text-decoration: none; font-weight: 700; }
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

export default AnxiousPage;
