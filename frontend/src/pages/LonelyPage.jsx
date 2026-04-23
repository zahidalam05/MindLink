import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Importing existing assets to maintain consistency
import aiHelpImg from '../assets/anxious-ai-help.png';
import strangerHelpImg from '../assets/anxious-stranger-help.png';

import understandingLonelyImg from '../assets/understanding-sadness.png';
import checkInImg from '../assets/check-in.png';
import resilienceImg from '../assets/anxiety-resilience.png';

const LonelyPage = () => {
  return (
    <div className="sad-page lonely-page">
      <Navbar />

      <main className="sad-main">
        {/* 1. Hero Section */}
        <section className="sad-hero" style={{ background: 'linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)' }}>
          <div className="container hero-container">
            <div className="hero-content">
              <div className="hero-badge" style={{ color: '#4338ca' }}>Belonging & Connection</div>
              <h1>Feeling <span className="gradient-text-alt">Lonely</span></h1>
              <p className="empathy-text subtitle">
                Bridging the gap between isolation and the warmth of shared experience.
              </p>
              <p className="empathy-text main-desc">
                Loneliness is more than just being alone; it is the distressing gap between the social connection you have and the connection you need. It is a universal human signal—like hunger or thirst—telling you that your soul is ready for belonging. This page is here to help you navigate that silence, understand its roots, and find gentle ways to reach across the distance.
              </p>
            </div>
          </div>
        </section>

        <div className="container main-content-flow">
          {/* 2. What Is Loneliness & Understanding */}
          <section className="feature-preview-card glass">
            <div className="feature-preview-content">
              <div className="hero-badge" style={{ color: '#4338ca' }}>Social Wellness</div>
              <h2>What Is <span className="gradient-text">Loneliness?</span></h2>
              <p>
                Loneliness is a subjective feeling of being disconnected. You can be in a crowded room or a long-term relationship and still feel profoundly lonely. It is not a character flaw or a sign of failure; it is a vital biological alarm designed to protect us as social creatures.
              </p>
              <p>
                Understanding that loneliness is a shared human experience—one that billions of people are feeling at this very moment—is the first step toward taking its power away.
              </p>
            </div>
            <div className="feature-preview-image">
              <img src={understandingLonelyImg} alt="Understanding Loneliness" />
            </div>
          </section>

          {/* 3. Common Causes & 4. Solitude vs Loneliness */}
          <section className="info-grid">
            <div className="info-card glass">
              <h3>Causes of Loneliness</h3>
              <p className="sub-hint">Life transitions often trigger these feelings:</p>
              <ul className="styled-list-lonely">
                <li><strong>Relocation:</strong> Moving to a new city, job, or university without an established network.</li>
                <li><strong>Bereavement:</strong> Losing someone who played a central role in your daily connection.</li>
                <li><strong>Digital Isolation:</strong> Passive social media use can create a sense of "missing out" or shallow connection.</li>
                <li><strong>Social Anxiety:</strong> The fear of judgment that causes us to retreat even when we crave company.</li>
                <li><strong>Invisible Struggles:</strong> Feeling that others don't truly "see" or understand your internal world.</li>
              </ul>
            </div>

            <div className="info-card glass">
              <h3>Solitude vs. Loneliness</h3>
              <p className="sub-hint">Learning to differentiate the two:</p>
              <ul className="styled-list-lonely">
                <li><strong>Solitude (Choice):</strong> Being alone by choice to reflect, create, or rest. It feels peaceful and restorative.</li>
                <li><strong>Loneliness (Distress):</strong> Being alone (or feeling alone) against your will. It feels heavy, draining, and painful.</li>
                <li><strong>Growth:</strong> Transforming some loneliness into solitude by finding joy in your own company while still seeking others.</li>
                <li><strong>Quality:</strong> Focus on the depth of connection rather than the number of acquaintances.</li>
              </ul>
            </div>
          </section>

          {/* 5. Connection Check */}
          <section className="feature-preview-card glass reverse">
            <div className="feature-preview-content">
              <div className="hero-badge" style={{ color: '#4338ca' }}>Relationship Audit</div>
              <h2>Check In <span className="gradient-text">With Your Tribe</span></h2>
              <p>
                Take a mindful inventory of your current connections. Often, we are lonely not for "more" people, but for "deeper" resonance.
              </p>
              <div className="checks-grid">
                <div className="check-item">Who is one person I can be completely honest with today?</div>
                <div className="check-item">Am I engaging in active conversation or just passive scrolling?</div>
                <div className="check-item">What is one shared interest I could explore with a new group?</div>
                <div className="check-item">How can I be a better friend to myself during this quiet period?</div>
              </div>
            </div>
            <div className="feature-preview-image">
              <img src={checkInImg} alt="Connection Check" />
            </div>
          </section>

          {/* 6. Reaching Out & 7. Reassurance */}
          <section className="info-grid">
            <div className="info-card glass">
              <h3>Taking the First Step</h3>
              <p className="empathy-text">
                Reaching out feels scary because it involves vulnerability. Start small: send a "thinking of you" text, join a hobby-based discord, or volunteer for a local cause. Action is the antidote to the stagnation of loneliness. Small, courageous movements bridge the gap.
              </p>
            </div>
            <div className="info-card glass" style={{ background: '#eef2ff' }}>
              <h3>You Are Never Truly Alone</h3>
              <p className="empathy-text" style={{ color: '#4338ca' }}>
                Right now, millions are reading these same words or feeling this same weight. Your loneliness is actually a thread that connects you to the collective human story. This is a season, not a sentence. You deserve to be seen, heard, and valued.
              </p>
            </div>
          </section>

          {/* 8. Actionable Tips */}
          <section className="breathing-section glass">
            <div className="section-head">
              <h2>Practical Steps for Connection</h2>
              <p>Simple ways to shift from isolation to interaction.</p>
            </div>
            <div className="kindness-wrap-container">
              <div className="check-item"><strong>Active Scrolling:</strong> Comment and engage instead of just watching; turn digital into social.</div>
              <div className="check-item"><strong>Nature Walks:</strong> Spending time in parks helps you feel connected to the living world.</div>
              <div className="check-item"><strong>Shared Hobbies:</strong> Join a book club, sports team, or art class to meet like-minded spirits.</div>
              <div className="check-item"><strong>Self-Date:</strong> Treat yourself with kindness; go to a cafe or cinema and enjoy your own company.</div>
              <div className="check-item"><strong>Small Talk:</strong> Brief interactions with neighbors or baristas build a sense of "ambient" belonging.</div>
            </div>
          </section>

          {/* 9. Motivation & Stories */}
          <section className="feature-preview-card glass">
            <div className="feature-preview-content">
              <div className="hero-badge" style={{ color: '#4338ca' }}>Inspiration</div>
              <h2>The <span className="gradient-text">Lighthouse</span></h2>
              <p>
                A lighthouse stands alone on a rocky cliff, surrounded by miles of crashing waves and vast silence. It might seem lonely, but its purpose is defined by its connection to others. It doesn't run all over the ocean looking for boats to save; it stands tall, shines its light, and waits for them to see it.
              </p>
              <p>
                During periods of loneliness, focus on "shining your light"—nourishing your interests, your health, and your kindness. When you stand strong in who you are, the right people will eventually find their way to your shore. Loneliness is just the sea between you and your next harbor.
              </p>
              <div className="checks-grid" style={{ marginTop: '2rem' }}>
                <div className="check-item" style={{ borderStyle: 'dotted', borderColor: '#818cf8', color: '#4338ca' }}>"I am a person worth knowing."</div>
                <div className="check-item" style={{ borderStyle: 'dotted', borderColor: '#818cf8', color: '#4338ca' }}>"My worth is not defined by my social calendar."</div>
                <div className="check-item" style={{ borderStyle: 'dotted', borderColor: '#818cf8', color: '#4338ca' }}>"I have the courage to reach out today."</div>
              </div>
            </div>
            <div className="feature-preview-image">
              <img src={resilienceImg} alt="The Lighthouse Story" />
            </div>
          </section>

          {/* Service refined sections */}
          <section className="service-refinements">
            {/* AI Help */}
            <div className="feature-preview-card glass">
              <div className="feature-preview-content">
                <div className="hero-badge" style={{ color: '#4338ca' }}>Immediate Listening</div>
                <h2>Someone to Talk to <span className="gradient-text">Right Now</span></h2>
                <p>
                  Loneliness doesn't keep office hours. Our AI is here 24/7 to listen without judgment, offer empathetic perspectives, and help you process your thoughts until you're ready to reach out to your human network.
                </p>
                <Link to="/ai-doctor" className="cta-btn primary" style={{ background: '#4338ca' }}>Chat with Your AI Guide</Link>
              </div>
              <div className="feature-preview-image">
                <img src={aiHelpImg} alt="AI Support" />
              </div>
            </div>

            {/* Stranger Help */}
            <div className="feature-preview-card glass reverse">
              <div className="feature-preview-content">
                <div className="hero-badge" style={{ color: '#4338ca' }}>Ambient Belonging</div>
                <h2>Connect with Others in <span className="gradient-text">Safe Spaces</span></h2>
                <p>
                  Join anonymous group chats or 1-on-1 sessions with people who truly understand what you're going through. Shared vulnerability is the fastest bridge to connection. Find your tribe in a space where everyone is welcome.
                </p>
                <Link to="/talk-to-strangers" className="cta-btn primary" style={{ background: '#4338ca' }}>Join the Conversation</Link>
              </div>
              <div className="feature-preview-image">
                <img src={strangerHelpImg} alt="Talk To Strangers" />
              </div>
            </div>


          </section>

          {/* 10. Helpful Resources */}
          <section className="info-card glass" style={{ width: '100%' }}>
            <h3>Loneliness & Connection Resources</h3>
            <p className="sub-hint">Explore expert guides on building belonging:</p>
            <ul className="styled-list-lonely">
              <li><a href="https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/feeling-lonely/" target="_blank" rel="noopener noreferrer">NHS: Practical Tips for Feeling Lonely</a></li>
              <li><a href="https://www.mentalhealth.org.uk/our-work/public-engagement/unlock-loneliness/15-things-do-if-youre-feeling-lonely" target="_blank" rel="noopener noreferrer">MH Foundation: 15 Things to Do if You're Feeling Lonely</a></li>
              <li><a href="https://www.everymindmatters.co.uk" target="_blank" rel="noopener noreferrer">Every Mind Matters: Better Health Loneliness Tool</a></li>
              <li><a href="https://en.wikipedia.org/wiki/Loneliness" target="_blank" rel="noopener noreferrer">The Sociology of Loneliness (Wikipedia)</a></li>
            </ul>
          </section>

          <p className="page-disclaimer">
            Disclaimer: The information provided above is for educational purposes and is not a substitute for professional mental health advice. If you are experiencing severe isolation or distress, please reach out to local support groups, your GP, or a mental health professional.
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
          background: linear-gradient(90deg, #4338ca, #6366f1);
          -webkit-background-clip: text; 
          background-clip: text;
          -webkit-text-fill-color: transparent; 
        }

        .gradient-text { 
          background: linear-gradient(90deg, #4338ca, #6366f1);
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
        
        .styled-list-lonely { list-style: none; display: flex; flex-direction: column; gap: 1.5rem; }
        .styled-list-lonely li { padding-left: 2.5rem; position: relative; color: var(--neutral-600); font-size: 1.15rem; line-height: 1.6; }
        .styled-list-lonely li::before { content: '→'; position: absolute; left: 0; color: #4338ca; font-weight: 700; }
        .styled-list-lonely li a { color: #4338ca; text-decoration: none; font-weight: 700; }
        .styled-list-lonely li a:hover { text-decoration: underline; }
        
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

export default LonelyPage;
