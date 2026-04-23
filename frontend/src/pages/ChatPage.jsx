import React, { useState, useRef, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getGeminiResponse } from '../utils/gemini';
import ReactMarkdown from 'react-markdown';

const ChatPage = () => {
  const [isChatStarted, setIsChatStarted] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messageAreaRef = useRef(null);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);

  const scrollToBottom = () => {
    if (messageAreaRef.current && isAutoScrolling) {
      const container = messageAreaRef.current;
      container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    // Use a small delay to ensure markdown has rendered and heights are calculated
    const timer = setTimeout(scrollToBottom, 100);
    return () => clearTimeout(timer);
  }, [messages, isLoading]);

  const handleStartChat = () => {
    setIsChatStarted(true);
    setMessages([{
      role: 'assistant',
      content: "Hi there. I'm your AI Wellness Assistant. How are you feeling today?"
    }]);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage = { role: 'user', content: inputValue };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      let response;
      try {
        response = await getGeminiResponse(inputValue, messages);
      } catch (firstError) {
        // Auto-retry once after 1 second (handles transient network issues)
        await new Promise(res => setTimeout(res, 1000));
        response = await getGeminiResponse(inputValue, messages);
      }
      const assistantMessage = { role: 'assistant', content: response };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Chat Error Details:", error);
      
      let errorMessageContent = "I'm sorry, I'm having trouble connecting right now. Please try again in a moment.";
      
      if (error.status === 429 || (error.message && error.message.includes("429"))) {
        errorMessageContent = "The AI chat limit for today has been reached. This project uses the Gemini API free tier, which allows a limited number of requests per day. Please try again later.";
      }
      
      const errorMessage = { role: 'assistant', content: errorMessageContent };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-page">
      <Navbar />

      <main className="chat-main container">
        {!isChatStarted ? (
          <div className="intro-view glass">
            <div className="illustration-container">
              <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="100" cy="100" r="80" fill="var(--primary-light)" />
                <path d="M100 60C111.046 60 120 68.9543 120 80C120 91.0457 111.046 100 100 100C88.9543 100 80 91.0457 80 80C80 68.9543 88.9543 60 100 60Z" fill="var(--primary)" />
                <path d="M60 140C60 117.909 77.9086 100 100 100C122.091 100 140 117.909 140 140V150H60V140Z" fill="var(--primary)" />
                <rect x="85" y="110" width="30" height="10" rx="5" fill="white" />
                <circle cx="100" cy="80" r="5" fill="white" />
              </svg>
            </div>
            <h1>AI Wellness Assistant</h1>
            <h3>A calm space to talk, reflect, and feel heard</h3>
            <p>This AI is designed to offer emotional support and general wellness guidance. It does not replace professional medical care.</p>
            <button className="start-chat-btn" onClick={handleStartChat}>Start Chat</button>
          </div>
        ) : (
          <div className="chat-container glass">
            <header className="chat-header">
              <div className="assistant-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="16" cy="16" r="14" fill="var(--primary-light)" />
                  <circle cx="16" cy="12" r="4" fill="var(--primary)" />
                  <path d="M8 24C8 20.6863 10.6863 18 14 18H18C21.3137 18 24 20.6863 24 24V26H8V24Z" fill="var(--primary)" />
                </svg>
              </div>
              <h2>AI Wellness Assistant</h2>
            </header>

            <div className="message-area" ref={messageAreaRef}>
              {messages.map((msg, index) => (
                <div key={index} className={`message-bubble ${msg.role}`}>
                  <div className="bubble-content">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="message-bubble assistant">
                  <div className="bubble-content loading">
                    <span className="dot"></span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                  </div>
                </div>
              )}
            </div>

            <form className="input-area" onSubmit={handleSendMessage}>
              <input 
                type="text" 
                placeholder="Type how you're feeling..." 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={isLoading}
              />
              <button type="submit" className="send-btn" disabled={isLoading}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2.01 21L23 12L2.01 3L2 10L17 12L2 14L2.01 21Z" fill="currentColor" />
                </svg>
              </button>
            </form>
          </div>
        )}
        {/* <p className="chat-disclaimer">
          This AI provides emotional support only. It is not a medical or professional healthcare service.
        </p> */}
      </main>

      <Footer />

      <style jsx>{`
        .chat-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: radial-gradient(circle at top left, #f3e8ff 0%, transparent 40%),
                     radial-gradient(circle at bottom right, #e0f2fe 0%, transparent 40%),
                      var(--neutral-50);
          background-attachment: fixed;
        }
        .chat-main {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 3rem 1.5rem;
          max-width: 900px;
          margin: 0 auto;
          width: 100%;
        }
        .intro-view {
          text-align: center;
          padding: 5rem 3rem;
          border-radius: 40px;
          width: 100%;
          background: rgba(255, 255, 255, 0.4);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.5);
          box-shadow: var(--shadow-xl);
          animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .illustration-container {
          margin-bottom: 2.5rem;
          filter: drop-shadow(0 10px 15px rgba(79, 70, 229, 0.1));
        }
        .intro-view h1 {
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 1.25rem;
          letter-spacing: -0.04em;
          background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .intro-view h3 {
          font-size: 1.75rem;
          color: var(--neutral-800);
          margin-bottom: 2rem;
          font-weight: 600;
          letter-spacing: -0.02em;
        }
        .intro-view p {
          color: var(--neutral-600);
          max-width: 550px;
          margin: 0 auto 3rem;
          line-height: 1.8;
          font-size: 1.1rem;
        }
        .start-chat-btn {
          padding: 1.25rem 4rem;
          background: var(--primary);
          color: white;
          border: none;
          border-radius: 100px;
          font-size: 1.2rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          box-shadow: 0 10px 25px -5px rgba(79, 70, 229, 0.4);
        }
        .start-chat-btn:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 20px 35px -10px rgba(79, 70, 229, 0.5);
          background: var(--secondary);
        }
        .start-chat-btn:active {
          transform: translateY(-2px) scale(0.98);
        }
        .chat-container {
          width: 100%;
          height: 850px;
          max-height: 105vh;
          display: flex;
          flex-direction: column;
          border-radius: 40px;
          overflow: hidden;
          background: rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.6);
          box-shadow: var(--shadow-2xl);
          animation: scaleIn 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .chat-header {
          padding: 1.5rem 2.5rem;
          border-bottom: 1px solid rgba(0,0,0,0.05);
          display: flex;
          align-items: center;
          gap: 1.25rem;
          background: rgba(255,255,255,0.4);
        }
        .assistant-icon {
          width: 44px;
          height: 44px;
          background: white;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-sm);
        }
        .chat-header h2 {
          font-size: 1.5rem;
          font-weight: 800;
          margin: 0;
          letter-spacing: -0.02em;
        }
        .message-area {
          flex: 1;
          padding: 2.5rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          background: rgba(255,255,255,0.1);
          scrollbar-width: thin;
          scrollbar-color: var(--neutral-200) transparent;
        }
        .message-area::-webkit-scrollbar {
          width: 6px;
        }
        .message-area::-webkit-scrollbar-thumb {
          background-color: var(--neutral-200);
          border-radius: 10px;
        }
        .message-bubble {
          max-width: 85%;
          padding: 1.25rem 1.75rem;
          border-radius: 24px;
          font-size: 1.1rem;
          line-height: 1.6;
          animation: messageSlide 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: var(--shadow-sm);
        }
        .message-bubble.user {
          align-self: flex-end;
          background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
          color: white;
          border-bottom-right-radius: 6px;
          box-shadow: 0 10px 20px -5px rgba(79, 70, 229, 0.2);
        }
        .message-bubble.assistant {
          align-self: flex-start;
          background: white;
          color: var(--neutral-800);
          border-bottom-left-radius: 6px;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.03);
        }

        /* Markdown Styling */
        .bubble-content :global(p) {
          margin: 0;
        }
        .bubble-content :global(p + p) {
          margin-top: 1rem;
        }
        .bubble-content :global(ul), .bubble-content :global(ol) {
          margin: 0.5rem 0;
          padding-left: 1.5rem;
        }
        .bubble-content :global(li) {
          margin-bottom: 0.25rem;
        }
        .bubble-content :global(code) {
          background: rgba(0,0,0,0.05);
          padding: 0.2rem 0.4rem;
          border-radius: 4px;
          font-family: monospace;
          font-size: 0.9em;
        }
        .bubble-content :global(strong) {
          font-weight: 700;
        }
        .input-area {
          padding: 2rem 2.5rem;
          display: flex;
          gap: 1.25rem;
          background: rgba(255,255,255,0.6);
          border-top: 1px solid rgba(0,0,0,0.05);
        }
        .input-area input {
          flex: 1;
          padding: 1rem 1.75rem;
          border: 1px solid var(--neutral-200);
          border-radius: 100px;
          font-size: 1.1rem;
          outline: none;
          transition: all 0.3s;
          background: white;
        }
        .input-area input:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
        }
        .send-btn {
          background: var(--primary);
          color: white;
          border: none;
          width: 52px;
          height: 52px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          box-shadow: 0 5px 15px rgba(79, 70, 229, 0.3);
        }
        .send-btn:hover {
          background: var(--secondary);
          transform: scale(1.1) rotate(5deg);
          box-shadow: 0 8px 20px rgba(79, 70, 229, 0.4);
        }
        .send-btn:disabled {
          background: var(--neutral-300);
          cursor: not-allowed;
          transform: none;
        }
        .chat-disclaimer {
          text-align: center;
          color: var(--neutral-500);
          font-size: 0.95rem;
          margin-top: 3rem;
          max-width: 500px;
          line-height: 1.6;
        }
        .loading {
          display: flex;
          gap: 6px;
          padding: 4px 0;
        }
        .dot {
          width: 10px;
          height: 10px;
          background: var(--neutral-300);
          border-radius: 50%;
          animation: dotPulse 1.5s infinite;
        }
        .dot:nth-child(2) { animation-delay: 0.2s; }
        .dot:nth-child(3) { animation-delay: 0.4s; }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes messageSlide {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes dotPulse {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.3); opacity: 1; }
        }

        @media (max-width: 768px) {
          .intro-view { padding: 3rem 1.5rem; }
          .intro-view h1 { font-size: 2.75rem; }
          .chat-container { 
            height: calc(100vh - 140px);
            border-radius: 24px;
            max-height: none;
          }
          .chat-main {
            padding: 1.5rem 1rem;
          }
          .message-area { 
            padding: 1.5rem 1rem;
          }
          .message-bubble { 
            max-width: 90%;
            padding: 1rem 1.25rem;
            font-size: 1rem;
          }
          .input-area { 
            padding: 1rem;
            gap: 0.75rem;
          }
          .input-area input {
            padding: 0.85rem 1.25rem;
            font-size: 1rem;
          }
          .send-btn {
            width: 48px;
            height: 48px;
            flex-shrink: 0;
          }
          .chat-header {
            padding: 1rem 1.5rem;
          }
          .chat-header h2 {
            font-size: 1.25rem;
          }
        }

        @media (max-width: 480px) {
          .intro-view h1 { font-size: 2.25rem; }
          .intro-view h3 { font-size: 1.35rem; }
          .start-chat-btn {
            padding: 1rem 2.5rem;
            font-size: 1rem;
          }
          .input-area {
            padding: 0.85rem;
            gap: 0.5rem;
          }
          .input-area input {
            padding: 0.75rem 1rem;
            font-size: 0.95rem;
          }
          .send-btn {
            width: 44px;
            height: 44px;
          }
        }
      `}</style>
    </div>
  );
};

export default ChatPage;
