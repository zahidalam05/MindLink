import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EmotionCard from '../components/EmotionCard';
import BMICalculator from '../components/BMICalculator';
import placeholderImg from '../assets/image.png';
import aiDoctorImg from '../assets/ai-doctor-preview.png';

import strangersImg from '../assets/strangers-preview.png';
import sadImg from '../assets/emotion-sad.png';
import anxiousImg from '../assets/emotion-anxious.png';
import exhaustedImg from '../assets/emotion-exhausted.png';
import examStressImg from '../assets/emotion-exam-stress.png';
import lowImg from '../assets/emotion-feeling-low.png';
import lonelyImg from '../assets/emotion-lonely.png';

const Home = () => {
  const emotions = [
    { title: 'Feeling Sad', active: true, image: sadImg, path: '/sad' },
    { title: 'Anxious', active: true, image: anxiousImg, path: '/anxious' },
    { title: 'Exhausted', active: true, image: exhaustedImg, path: '/exhausted' },
    { title: 'Exam Stress', active: true, image: examStressImg, path: '/exam-stress' },
    { title: 'Feeling Low', active: true, image: lowImg, path: '/low-mood' },
    { title: 'Lonely', active: true, image: lonelyImg, path: '/lonely' },
  ];

  return (
    <div className="home-page">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="hero">
          <div className="container hero-container">
            <div className="hero-content">
              <div className="hero-badge">A safe space for you</div>
              <h1>How are you feeling <span className="gradient-text">today?</span></h1>
              <p>You are not alone. Let's understand your emotions together with compassion and clarity.</p>
              <div className="hero-actions">
                <Link to="/chat" className="cta-btn primary">AI Doctor</Link>

              </div>
            </div>
            {/* <div className="hero-illustration">
              <div className="illustration-wrapper">
                <div className="blob-bg"></div>
                <img src={placeholderImg} alt="MindLink Illustration" className="hero-img glass" />
                <div className="floating-elements">
                  <div className="floating-card c1 glass">🧘 Meditation</div>
                  <div className="floating-card c2 glass">💙 Support</div>
                  <div className="floating-card c3 glass">✨ Clarity</div>
                  <div className="floating-card c4 glass">🌿 Growth</div>
                </div>
              </div>
            </div> */}
          </div>
        </section>

        {/* Emotion Cards Section */}
        <section id="emotions" className="emotion-grid-section">
          <div className="emotionsdiv">
            <div className="section-header centered-header">
              <h2 className="section-title">Explore Your Emotions</h2>
              <p>Select what resonates with you most right now to begin your journey of understanding. Every emotion is valid and has its own story.</p>
            </div>
            <div className="emotion-grid">
              {emotions.map((emotion, index) => (
                <EmotionCard key={index} title={emotion.title} image={emotion.image} active={emotion.active} path={emotion.path} />
              ))}
            </div>
          </div>
        </section>
 
         {/* Feature Previews Section */}
         <section className="feature-previews">
           <div className="container">
             {/* AI Doctor Preview */}
             <div className="feature-preview-card glass">
               <div className="feature-preview-content">
                 <div className="hero-badge">Instant Support</div>
                 <h2>Compassionate <span className="gradient-text">AI Guidance</span></h2>
                 <p>Talk to our virtual specialist anytime. A safe, judgment-free space to share your thoughts and receive immediate emotional support.</p>
                 <Link to="/chat" className="cta-btn primary">Launch AI Doctor</Link>
               </div>
               <div className="feature-preview-image">
                 <img src={aiDoctorImg} alt="AI Doctor Preview" />
               </div>
             </div>
 


             {/* Talk To Strangers */}
             <div className="feature-preview-card glass">
               <div className="feature-preview-content">
                 <div className="hero-badge">Real Connection</div>
                 <h2>Speak with <span className="gradient-text">Kind Souls</span></h2>
                 <p>Join anonymous group sessions with people who truly understand. Because sometimes, the best support comes from someone walking a similar path.</p>
                 <Link to="/talk-to-strangers" className="cta-btn primary">Meet Someone</Link>
               </div>
               <div className="feature-preview-image">
                 <img src={strangersImg} alt="Talk To Strangers Preview" />
               </div>
             </div>
           </div>
         </section>
 
         {/* Wellness Tools Section */}
        <section className="wellness-section">
          <div className="container wellness-stack-container">
            <div className="wellness-info " >
              <div className="hero-badge">Wellness first</div>
              <h2>Nurture Your Well-being</h2>
              <p className="wellness-desc">Physical health is deeply connected to your emotional state. These habits support your mind as much as your body.</p>
              
              <div className="wellness-content-grid">
                <div className="wellness-item-expanded glass">
                  <h3>🍽️ Diet Reference</h3>
                  <div className="wellness-details">
                    <div className="detail-box">
                      <h5>Leafy Greens (Spinach, Kale, Moringa)</h5>
                      <p>Rich in folate and iron, leafy greens support brain function and help regulate mood and energy levels. Including them regularly can help reduce feelings of mental fatigue.</p>
                    </div>
                    <div className="detail-box">
                      <h5>Whole Grains (Oats, Brown Rice, Millets)</h5>
                      <p>Whole grains provide slow-releasing energy, helping maintain stable blood sugar levels and reducing sudden energy crashes that can affect focus and emotions.</p>
                    </div>
                    <div className="detail-box">
                      <h5>Omega-3 Sources (Salmon, Flaxseeds, Walnuts)</h5>
                      <p>Omega-3 fatty acids are linked to brain health and cognitive balance. These foods support concentration and emotional stability over time.</p>
                    </div>
                    <div className="detail-box">
                      <h5>Fresh Fruits & Berries</h5>
                      <p>Fruits like berries, oranges, and bananas are rich in antioxidants and natural vitamins that support overall wellness and help the body manage daily stress.</p>
                    </div>
                    <div className="detail-box highlight">
                      <h5>Hydration Matters</h5>
                      <p>Even mild dehydration can impact mood and alertness. Drinking enough water throughout the day is a simple but powerful wellness habit.</p>
                    </div>
                  </div>
                </div>

                <div className="wellness-item-expanded glass">
                  <h3>🧘 Yoga & Benefits</h3>
                  <div className="wellness-details">
                    <div className="detail-box">
                      <h5>Child’s Pose (Balasana)</h5>
                      <p>A deeply calming posture that gently stretches the back and hips while encouraging slow, relaxed breathing. Often used to release mental tension and promote a sense of safety.</p>
                    </div>
                    <div className="detail-box">
                      <h5>Cat–Cow Pose (Marjaryasana–Bitilasana)</h5>
                      <p>A flowing movement that synchronizes breath with motion, helping improve spinal flexibility while calming the nervous system and improving body awareness.</p>
                    </div>
                    <div className="detail-box">
                      <h5>Tree Pose (Vrikshasana)</h5>
                      <p>This balance-focused posture encourages mental steadiness and concentration, helping improve focus and grounding during stressful or overwhelming moments.</p>
                    </div>
                    <div className="detail-box">
                      <h5>Savasana (Deep Rest Pose)</h5>
                      <p>A guided rest posture that allows the body and mind to fully relax. It supports nervous system recovery and helps the mind slow down after emotional or mental strain.</p>
                    </div>
                    <div className="detail-box highlight">
                      <h5>Consistency Over Intensity</h5>
                      <p>Practicing gentle yoga regularly, even for a few minutes a day, can support emotional balance and improve overall wellbeing.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="wellness-tool-centered">
              {/* <BMICalculator /> */}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <style jsx>{`
        .home-page {
           overflow-x: hidden;
         }
 
         /* Feature Previews */
         .feature-previews {
           padding: var(--section-padding);
           background: white;
         }
         .feature-preview-card {
           display: flex;
           align-items: center;
           gap: 6rem;
           padding: 4rem;
           border-radius: 60px;
           margin-bottom: 5rem;
           transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
         }
         .feature-preview-card:hover {
           transform: translateY(-10px);
           box-shadow: var(--shadow-2xl);
         }
         .feature-preview-card.reverse {
           flex-direction: row-reverse;
         }
         .feature-preview-content {
           flex: 1.2;
         }
         .feature-preview-content h2 {
           font-size: 3.5rem;
           font-weight: 800;
           margin-bottom: 1.5rem;
           letter-spacing: -0.04em;
           line-height: 1.1;
         }
         .feature-preview-content p {
           font-size: 1.25rem;
           color: var(--neutral-600);
           margin-bottom: 2.5rem;
           line-height: 1.6;
         }
         .feature-preview-image {
           flex: 1;
           display: flex;
           justify-content: center;
           align-items: center;
         }
         .feature-preview-image img {
           width: 100%;
           max-width: 450px;
           border-radius: 40px;
           box-shadow: var(--shadow-xl);
         }
 
         @media (max-width: 1024px) {
           .feature-preview-card, .feature-preview-card.reverse {
             flex-direction: column;
             gap: 3rem;
             padding: 3rem 2rem;
             text-align: center;
             border-radius: 40px;
           }
           .feature-preview-content h2 {
             font-size: 2.75rem;
           }
           .feature-preview-image img {
             max-width: 350px;
           }
         }

        /* Hero Styles */
        .hero {
          padding: 8rem 0;
          position: relative;
        }
        .hero-container {
          display: flex;
          align-items: center;
          gap: 5rem;
        }
        .hero-content {
          flex: 1;
          text-align: left;
        }
        .hero-badge {
          display: inline-block;
          padding: 0.5rem 1rem;
          background: var(--primary-light);
          color: var(--primary);
          border-radius: 100px;
          font-weight: 700;
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 2rem;
        }
        .hero-content h1 {
          font-size: 4.5rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
          letter-spacing: -0.04em;
        }
        .gradient-text {
          background: linear-gradient(90deg, var(--primary), var(--accent));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hero-content p {
          font-size: 1.25rem;
          color: var(--neutral-600);
          margin-bottom: 3rem;
          max-width: 500px;
        }
        .hero-actions {
          display: flex;
          gap: 1.25rem;
        }
        .cta-btn {
          padding: 1.1rem 2.25rem;
          border-radius: 18px;
          font-weight: 700;
          font-size: 1.1rem;
          transition: all 0.3s ease;
        }
        .cta-btn.primary {
          background: var(--neutral-900);
          color: white;
          box-shadow: var(--shadow-lg);
        }
        .cta-btn.primary:hover {
          background: var(--primary);
          transform: translateY(-3px);
          box-shadow: var(--shadow-xl);
        }
        .cta-btn.secondary {
          background: white;
          color: var(--neutral-900);
          border: 2px solid var(--neutral-200);
        }
        .cta-btn.secondary:hover {
          border-color: var(--neutral-900);
        }

        .hero-illustration {
          flex: 1;
          position: relative;
        }
        .illustration-wrapper {
          padding: 1.5rem;
          border-radius: 40px;
          box-shadow: var(--shadow-xl);
          transform: rotate(2deg);
        }
        .hero-img {
          width: 100%;
          border-radius: 28px;
          filter: contrast(1.05) brightness(0.95);
        }

        .floating-card {
          position: absolute;
          padding: 1rem 2rem;
          border-radius: 20px;
          font-weight: 700;
          box-shadow: var(--shadow-lg);
          animation: float 6s ease-in-out infinite;
        }
        .c1 { top: -20px; left: -20px; color: var(--primary); }
        .c2 { bottom: 40px; right: -20px; color: var(--accent); animation-delay: 3s; }

        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(2deg); }
          50% { transform: translateY(-20px) rotate(-1deg); }
        }

        /* Enhanced Illustration Styles (if uncommented) */
        .illustration-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .blob-bg {
          position: absolute;
          width: 120%;
          height: 120%;
          background: radial-gradient(circle, var(--primary-light) 0%, transparent 70%);
          filter: blur(40px);
          z-index: -1;
          animation: pulse 8s ease-in-out infinite;
        }
        .hero-img.glass {
          max-width: 100%;
          border-radius: 40px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1);
        }
        .c1 { top: -10%; left: -10%; animation-delay: 0s; }
        .c2 { bottom: 10%; right: -5%; animation-delay: 2s; }
        .c3 { top: 20%; right: -10%; animation-delay: 4s; }
        .c4 { bottom: -5%; left: 5%; animation-delay: 1s; }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.1); opacity: 0.8; }
        }

        /* Section Commons */
        .section-header {
          text-align: center;
          max-width: 800px;
          margin: 0 auto 5rem;
        }
        .section-header p {
          font-size: 1.25rem;
          color: var(--neutral-600);
        }

        /* Emotion Grid */
        .emotion-grid-section {
          padding: var(--section-padding);
        }
        .emotionsdiv {
          max-width: var(--container-max);
          margin: 0 auto;
          padding: 0 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }
        .emotion-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2.5rem;
          width: 100%;
        }

        /* Wellness */
        .wellness-section {
          padding: var(--section-padding);
          background: var(--neutral-100);
        }
        .wellness-stack-container {
          display: flex;
          flex-direction: column;
          gap: 4rem;
          align-items: center;
          text-align: center;
        }
        .wellness-info {
          width: 100%;
          max-width: 900px;
        }
        .wellness-info h2 {
          font-size: 2.75rem;
          font-weight: 800;
          margin-bottom: 1rem;
          letter-spacing: -0.02em;
        }
        .wellness-desc {
          font-size: 1.25rem;
          color: var(--neutral-600);
          max-width: 600px;
          margin: 0 auto 3rem;
        }
        .wellness-content-grid {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          gap: 3rem;
          text-align: left;
          margin-top: 2rem;
        }
        .wellness-item-expanded {
          padding: 3rem;
          border-radius: 40px;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          max-width: 900px;
          width: 100%;
        }
        .wellness-item-expanded h3 {
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--primary);
          margin-bottom: 0.5rem;
        }
        .wellness-details {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .detail-box h5 {
          font-size: 1rem;
          font-weight: 700;
          color: var(--neutral-900);
          margin-bottom: 0.25rem;
        }
        .detail-box p {
          font-size: 0.95rem;
          color: var(--neutral-600);
          line-height: 1.5;
        }
        .detail-box.highlight {
          padding: 1.25rem;
          background: var(--primary-light);
          border-radius: 20px;
          border-left: 4px solid var(--primary);
        }
        .wellness-tool-centered {
          width: 100%;
          max-width: 500px;
          margin-top: 2rem;
        }

        @media (max-width: 1024px) {
          .hero-container, .wellness-container {
            flex-direction: column;
            text-align: center;
          }
          .hero-content {
            text-align: center;
          }
          .hero-content p {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-actions {
            justify-content: center;
          }
          .emotion-grid {
            grid-template-columns: 1fr 1fr;
          }
          .hero-content h1 {
            font-size: 3.5rem;
          }
          .wellness-info {
            order: 2;
          }
          .wellness-tool {
            order: 1;
            width: 100%;
            max-width: 500px;
          }
        }
        @media (max-width: 640px) {
          .emotion-grid {
            grid-template-columns: 1fr;
          }
          .hero-content h1 {
            font-size: 2.75rem;
          }
          .wellness-grid {
            grid-template-columns: 1fr;
          }
          /* Smaller CTA buttons on mobile */
          .cta-btn {
            padding: 0.85rem 1.5rem;
            font-size: 0.95rem;
          }
          .hero-actions {
            flex-direction: column;
            gap: 0.75rem;
          }
          .wellness-item-expanded {
            padding: 2rem 1.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
