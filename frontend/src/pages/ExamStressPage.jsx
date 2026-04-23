import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Importing existing assets to maintain consistency and fulfill the request of no new generation
import aiHelpImg from '../assets/anxious-ai-help.png';
import strangerHelpImg from '../assets/anxious-stranger-help.png';

import understandingAnxietyImg from '../assets/understanding-anxiety.png';
import checkInImg from '../assets/check-in.png';
import resilienceImg from '../assets/anxiety-resilience.png';

const ExamStressPage = () => {
  return (
    <div className="sad-page exam-stress-page">
      <Navbar />

      <main className="sad-main">
        {/* 1. Hero Section */}
        <section className="sad-hero" style={{ background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)' }}>
          <div className="container hero-container">
            <div className="hero-content">
              <div className="hero-badge" style={{ color: '#d97706' }}>Focus & Clarity</div>
              <h1>Exam <span className="gradient-text-alt">Stress</span></h1>
              <p className="empathy-text subtitle">
                Transforming academic pressure into peak performance and peace.
              </p>
              <p className="empathy-text main-desc">
                It's completely normal to feel a surge of pressure during exam season. That racing heart or the sudden "blanking" is your body responding to a high-stakes challenge. This page is designed to help you navigate that intensity, providing tools to stay grounded, strategies to study effectively, and the reminder that your worth is far greater than any single grade.
              </p>
            </div>
          </div>
        </section>

        <div className="container main-content-flow">
          {/* 2. What Is Exam Stress & Understanding */}
          <section className="feature-preview-card glass">
            <div className="feature-preview-content">
              <div className="hero-badge" style={{ color: '#d97706' }}>Academic Awareness</div>
              <h2>What Is <span className="gradient-text">Exam Stress?</span></h2>
              <p>
                Exam stress is the tension and anxiety that occurs around upcoming assessments. It often stems from a fear of failure, high expectations (from ourselves or others), or feeling underprepared. A small amount of stress can actually be motivating, but when it becomes overwhelming, it can hinder your ability to focus and recall information.
              </p>
              <p>
                Understanding that this is a temporary physiological response—and not a permanent state—allows you to apply techniques that bring your nervous system back into balance.
              </p>
            </div>
            <div className="feature-preview-image">
              <img src={understandingAnxietyImg} alt="Understanding Exam Stress" />
            </div>
          </section>

          {/* 3. Why We Feel Stressed & 4. Signs */}
          <section className="info-grid">
            <div className="info-card glass">
              <h3>Causes of Exam Stress</h3>
              <p className="sub-hint">Identifying the root helps in choosing the right tool:</p>
              <ul className="styled-list-exam">
                <li><strong>Lifestyle Choices:</strong> Inadequate sleep, poor nutrition, and excessive caffeine intake.</li>
                <li><strong>Information Gaps:</strong> Uncertainty about exam formats, locations, or specific course requirements.</li>
                <li><strong>Psychological Pressure:</strong> Negative self-talk, irrational beliefs about outcomes, or perfectionism.</li>
                <li><strong>Study Habits:</strong> Inconsistent coverage, trying to memorize without understanding, or "binge" studying.</li>
                <li><strong>External Expectations:</strong> Pressure from parents, peers, or the fear of losing respect from others.</li>
              </ul>
            </div>

            <div className="info-card glass">
              <h3>Signs of Stress</h3>
              <p className="sub-hint">Your body and mind signal when the pressure is too high:</p>
              <ul className="styled-list-exam">
                <li><strong>Physical:</strong> Fast heartbeat, tense muscles, headaches, upset stomach, or difficulty sleeping.</li>
                <li><strong>Behavioural:</strong> Fidgeting, nail-biting, or changes in eating and social habits.</li>
                <li><strong>Mental:</strong> Difficulty concentrating, racing thoughts, or "going blank" during practice.</li>
                <li><strong>Emotional:</strong> Uncontrolled feelings of dread, helplessness, or irritability.</li>
                <li><strong>Cognitive:</strong> Brain fog and a sudden lack of problem-solving abilities.</li>
              </ul>
            </div>
          </section>

          {/* 5. Check In With Yourself */}
          <section className="feature-preview-card glass reverse">
            <div className="feature-preview-content">
              <div className="hero-badge" style={{ color: '#d97706' }}>Balance Check</div>
              <h2>Check In <span className="gradient-text">With Yourself</span></h2>
              <p>
                Take a mindful pause from your books. Assessing your state can help you decide whether you need a quick focus tool or a longer break.
              </p>
              <div className="checks-grid">
                <div className="check-item">Am I breathing into my chest (shallow) or my belly (deep)?</div>
                <div className="check-item">Is my current 'to-do' list realistic for the hours remaining today?</div>
                <div className="check-item">Is my self-talk supportive ("I can handle this") or critical?</div>
                <div className="check-item">What is one small section I can master in the next 25 minutes?</div>
              </div>
            </div>
            <div className="feature-preview-image">
              <img src={checkInImg} alt="Mindful Check-In" />
            </div>
          </section>

          {/* 6. Cognitive Restructuring & 7. Reassurance */}
          <section className="info-grid">
            <div className="info-card glass">
              <h3>Change the Narrative</h3>
              <p className="empathy-text">
                Some people see exams as a threat. Cognitive restructuring involves catching negative thoughts like "I'll fail no matter what" and replacing them with Fact-based perspectives like "I have prepared for several topics, and I can tackle one question at a time."
              </p>
            </div>
            <div className="info-card glass" style={{ background: '#fffbeb' }}>
              <h3>Grades Are Not Your Worth</h3>
              <p className="empathy-text" style={{ color: '#b45309' }}>
                Your exam results are a snapshot of your performance on a specific day, in a specific room. They are not a measure of your intelligence, your potential, or your value as a human being. Your future has many paths, and this is just one of many steps.
              </p>
            </div>
          </section>

          {/* 8. Study & Exam Strategies */}
          <section className="breathing-section glass">
            <div className="section-head">
              <h2>Strategies for Success</h2>
              <p>Effective tools to manage both your material and your mindset.</p>
            </div>
            <div className="kindness-wrap-container">
              <div className="check-item"><strong>4-7-8 Breathing:</strong> Use this right before the paper starts to settle your nerves.</div>
              <div className="check-item"><strong>Active Recall:</strong> Test yourself rather than just re-reading notes to build confidence.</div>
              <div className="check-item"><strong>POMODORO:</strong> Study for 25 mins, break for 5. It prevents cognitive overload.</div>
              <div className="check-item"><strong>Plan the Practical:</strong> Confirm your exam time, location, and tools 24 hours early.</div>
              <div className="check-item"><strong>Body Care:</strong> Prioritize 7-8 hours of sleep; a tired brain cannot recall well.</div>
            </div>
          </section>

          {/* 9. Motivation & Stories */}
          <section className="feature-preview-card glass">
            <div className="feature-preview-content">
              <div className="hero-badge" style={{ color: '#d97706' }}>Inspiration</div>
              <h2>The Sharp <span className="gradient-text">Axe</span></h2>
              <p>
                A young woodcutter was struggling to chop down a tree. He swung harder and harder, but the tree barely budged. An elder woodcutter walked by and said, "Why don't you stop and sharpen your axe?" The young man replied, "I'm too busy chopping to stop!"
              </p>
              <p>
                In the academic world, "sharpening the axe" means taking care of your mental health and study strategies. Taking a break to breathe, sleep, or plan isn't "wasting time"—it's ensuring that when you do work, your efforts are effective. 
              </p>
              <div className="checks-grid" style={{ marginTop: '2rem' }}>
                <div className="check-item" style={{ borderStyle: 'dotted', borderColor: '#fbbf24', color: '#d97706' }}>"I am capable of learning difficult things."</div>
                <div className="check-item" style={{ borderStyle: 'dotted', borderColor: '#fbbf24', color: '#d97706' }}>"One exam does not define my entire future."</div>
                <div className="check-item" style={{ borderStyle: 'dotted', borderColor: '#fbbf24', color: '#d97706' }}>"I prioritize my well-being over performance."</div>
              </div>
            </div>
            <div className="feature-preview-image">
              <img src={resilienceImg} alt="The Sharp Axe" />
            </div>
          </section>

          {/* Service refined sections */}
          <section className="service-refinements">
            {/* AI Help */}
            <div className="feature-preview-card glass">
              <div className="feature-preview-content">
                <div className="hero-badge" style={{ color: '#d97706' }}>Focus Coach</div>
                <h2>Optimize Study with <span className="gradient-text">AI Support</span></h2>
                <p>
                  Feeling overwhelmed by a massive syllabus? Our AI can help you break down your study goals, create a realistic schedule, and provide quick summaries to test your knowledge. Let's tackle the workload together.
                </p>
                <Link to="/ai-doctor" className="cta-btn primary" style={{ background: '#d97706' }}>Consult Your Study AI</Link>
              </div>
              <div className="feature-preview-image">
                <img src={aiHelpImg} alt="AI Study Support" />
              </div>
            </div>

            {/* Stranger Help */}
            <div className="feature-preview-card glass reverse">
              <div className="feature-preview-content">
                <div className="hero-badge" style={{ color: '#d97706' }}>Peer Perspective</div>
                <h2>Study Groups & <span className="gradient-text">Peer Support</span></h2>
                <p>
                  You're not the only one feeling the pressure. Join an anonymous study session or a venting circle with students across the globe. Share tips, stay accountable, and realize that you're part of a supportive community.
                </p>
                <Link to="/talk-to-strangers" className="cta-btn primary" style={{ background: '#d97706' }}>Find Study Peers</Link>
              </div>
              <div className="feature-preview-image">
                <img src={strangerHelpImg} alt="Talk To Strangers" />
              </div>
            </div>


          </section>

          {/* 10. Helpful Resources */}
          <section className="info-card glass" style={{ width: '100%' }}>
            <h3>Academic Wellness Resources</h3>
            <p className="sub-hint">Explore detailed guides from world-leading universities:</p>
            <ul className="styled-list-exam">
              <li><a href="https://www.concordia.ca/cunews/offices/provost/health/topics/stress-management/exam-stress.html" target="_blank" rel="noopener noreferrer">Concordia: Strategies to Manage Exam Stress</a></li>
              <li><a href="https://www.21kschool.com/in/blog/exam-stress/" target="_blank" rel="noopener noreferrer">21K School: Coping with Study Pressure</a></li>
              <li><a href="https://services.unimelb.edu.au/counsel/resources/study-related-issues/exam-anxiety" target="_blank" rel="noopener noreferrer">University of Melbourne: Overcoming Exam Anxiety</a></li>
              <li><a href="https://en.wikipedia.org/wiki/Test_anxiety" target="_blank" rel="noopener noreferrer">The Science of Test Anxiety (Wikipedia)</a></li>
            </ul>
          </section>

          <p className="page-disclaimer">
            Disclaimer: The information provided above is for educational purposes and is not a substitute for professional mental health advice. If you are experiencing high levels of academic distress, please reach out to your institution's counseling services or a mental health professional.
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
          background: linear-gradient(90deg, #d97706, #fbbf24);
          -webkit-background-clip: text; 
          background-clip: text;
          -webkit-text-fill-color: transparent; 
        }

        .gradient-text { 
          background: linear-gradient(90deg, #d97706, #fbbf24);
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
        
        .styled-list-exam { list-style: none; display: flex; flex-direction: column; gap: 1.5rem; }
        .styled-list-exam li { padding-left: 2.5rem; position: relative; color: var(--neutral-600); font-size: 1.15rem; line-height: 1.6; }
        .styled-list-exam li::before { content: '→'; position: absolute; left: 0; color: #d97706; font-weight: 700; }
        .styled-list-exam a { color: #d97706; text-decoration: none; font-weight: 700; }
        .styled-list-exam a:hover { text-decoration: underline; }
        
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

export default ExamStressPage;
