'use client';
import { useState, useEffect, useRef } from 'react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm Namdapha Assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const quickReplies = [
    "Tell me about Namdapha House",
    "Upcoming events",
    "How to join?",
    "House clubs information",
    "Contact details"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (text = inputText) => {
    if (!text.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: text,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = getBotResponse(text);
      const botMessage = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const getBotResponse = (userText) => {
    const text = userText.toLowerCase();
    
    if (text.includes('namdapha') || text.includes('house') || text.includes('about')) {
      return "Namdapha House is one of the prestigious student houses at IIT Madras, known for its rich legacy of excellence, innovation, and strong community spirit. We foster academic growth, cultural development, and leadership skills among our members.";
    }
    
    if (text.includes('event') || text.includes('upcoming')) {
      return "We have exciting events coming up! Our Cultural Night is on Jan 15th, Tech Innovation Summit on Jan 22nd, and Inter-House Sports Championship on Feb 5th. Would you like more details about any specific event?";
    }
    
    if (text.includes('join') || text.includes('membership')) {
      return "To join Namdapha House, you need to go through our verification process. Click on the 'Join Us' button on our website to fill out the application form. We welcome students who share our values of excellence and community spirit!";
    }
    
    if (text.includes('club') || text.includes('clubs')) {
      return "Namdapha House has 15+ active clubs covering various interests including technology, arts, sports, music, drama, and more. Each club has dedicated leads and organizes regular activities and events. Visit our 'House Clubs' section for detailed information!";
    }
    
    if (text.includes('contact') || text.includes('reach')) {
      return "You can reach us through our website's contact form, or connect with our House Council members. For specific queries, you can also reach out to our teams - Web-ops, PR, Outreach, or Multimedia based on your needs.";
    }
    
    if (text.includes('hello') || text.includes('hi') || text.includes('hey')) {
      return "Hello there! Welcome to Namdapha House! I'm here to help you with any questions about our house, events, clubs, or how to get involved. What would you like to know?";
    }
    
    if (text.includes('thanks') || text.includes('thank you')) {
      return "You're very welcome! If you have any other questions about Namdapha House, feel free to ask. I'm here to help! 😊";
    }
    
    return "That's an interesting question! I'm still learning, but I'd be happy to connect you with our team members who can provide more specific information. You can also explore our website sections or contact us directly for detailed assistance.";
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="chatbot-container">
      {/* Chat Button */}
      <button 
        className={`chat-toggle ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.3 5.71c-.39-.39-1.02-.39-1.41 0L12 10.59 7.11 5.7c-.39-.39-1.02-.39-1.41 0-.39.39-.39 1.02 0 1.41L10.59 12 5.7 16.89c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0L12 13.41l4.89 4.88c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41L13.41 12l4.89-4.89c.38-.38.38-1.02 0-1.4z"/>
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 13h-2v-2h2v2zm0-4h-2V7h2v4z"/>
          </svg>
        )}
        <span className="chat-badge">💬</span>
      </button>

      {/* Chat Window */}
      <div className={`chat-window ${isOpen ? 'open' : ''}`}>
        <div className="chat-header">
          <div className="chat-avatar">
            <span>N</span>
          </div>
          <div className="chat-info">
            <h4>Namdapha Assistant</h4>
            <span className="status">Online</span>
          </div>
          <button 
            className="close-btn"
            onClick={() => setIsOpen(false)}
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.3 5.71c-.39-.39-1.02-.39-1.41 0L12 10.59 7.11 5.7c-.39-.39-1.02-.39-1.41 0-.39.39-.39 1.02 0 1.41L10.59 12 5.7 16.89c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0L12 13.41l4.89 4.88c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41L13.41 12l4.89-4.89c.38-.38.38-1.02 0-1.4z"/>
            </svg>
          </button>
        </div>

        <div className="chat-messages">
          {messages.map((message) => (
            <div 
              key={message.id}
              className={`message ${message.sender === 'user' ? 'user' : 'bot'}`}
            >
              <div className="message-content">
                <p>{message.text}</p>
                <span className="message-time">{formatTime(message.timestamp)}</span>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="message bot typing">
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Replies */}
        {messages.length === 1 && (
          <div className="quick-replies">
            <p>Quick questions:</p>
            <div className="quick-replies-grid">
              {quickReplies.map((reply, index) => (
                <button
                  key={index}
                  className="quick-reply"
                  onClick={() => handleSendMessage(reply)}
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="chat-input">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type your message..."
            className="input-field"
          />
          <button 
            onClick={() => handleSendMessage()}
            className="send-btn"
            disabled={!inputText.trim()}
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
            </svg>
          </button>
        </div>
      </div>

      <style jsx>{`
        .chatbot-container {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          z-index: 1000;
        }

        .chat-toggle {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary-purple), var(--primary-light));
          border: none;
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          transition: all 0.3s ease;
          box-shadow: 0 4px 20px rgba(72, 0, 107, 0.4);
        }

        .chat-toggle:hover {
          transform: scale(1.1);
          box-shadow: 0 6px 25px rgba(72, 0, 107, 0.6);
        }

        .chat-toggle svg {
          width: 24px;
          height: 24px;
          transition: all 0.3s ease;
        }

        .chat-toggle.open svg {
          transform: rotate(90deg);
        }

        .chat-badge {
          position: absolute;
          top: -5px;
          right: -5px;
          background: #ff4757;
          border-radius: 50%;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          animation: pulse 2s infinite;
        }

        .chat-window {
          position: absolute;
          bottom: 80px;
          right: 0;
          width: 350px;
          height: 500px;
          background: rgba(47, 0, 70, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(201, 153, 225, 0.3);
          border-radius: 16px;
          display: flex;
          flex-direction: column;
          transform: scale(0) translateY(20px);
          opacity: 0;
          transition: all 0.3s ease;
          transform-origin: bottom right;
          overflow: hidden;
        }

        .chat-window.open {
          transform: scale(1) translateY(0);
          opacity: 1;
        }

        .chat-header {
          display: flex;
          align-items: center;
          padding: 1rem;
          background: rgba(201, 153, 225, 0.1);
          border-bottom: 1px solid rgba(201, 153, 225, 0.2);
        }

        .chat-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary-purple), var(--primary-light));
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          color: white;
          margin-right: 0.75rem;
        }

        .chat-info h4 {
          margin: 0;
          color: var(--white);
          font-size: 1rem;
        }

        .status {
          color: var(--primary-light);
          font-size: 0.8rem;
        }

        .close-btn {
          background: none;
          border: none;
          color: var(--gray-300);
          cursor: pointer;
          margin-left: auto;
          padding: 0.25rem;
          border-radius: 4px;
          transition: all 0.3s ease;
        }

        .close-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: var(--white);
        }

        .close-btn svg {
          width: 18px;
          height: 18px;
        }

        .chat-messages {
          flex: 1;
          overflow-y: auto;
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .message {
          display: flex;
          margin-bottom: 0.5rem;
        }

        .message.user {
          justify-content: flex-end;
        }

        .message-content {
          max-width: 80%;
          padding: 0.75rem 1rem;
          border-radius: 18px;
          position: relative;
        }

        .message.bot .message-content {
          background: rgba(201, 153, 225, 0.2);
          color: var(--white);
          border-bottom-left-radius: 6px;
        }

        .message.user .message-content {
          background: linear-gradient(135deg, var(--primary-purple), var(--primary-light));
          color: var(--white);
          border-bottom-right-radius: 6px;
        }

        .message-content p {
          margin: 0;
          line-height: 1.4;
          font-size: 0.9rem;
        }

        .message-time {
          font-size: 0.7rem;
          opacity: 0.7;
          display: block;
          margin-top: 0.25rem;
        }

        .typing-indicator {
          display: flex;
          gap: 0.25rem;
          align-items: center;
        }

        .typing-indicator span {
          width: 6px;
          height: 6px;
          background: var(--primary-light);
          border-radius: 50%;
          animation: typing 1.4s infinite ease-in-out;
        }

        .typing-indicator span:nth-child(2) {
          animation-delay: 0.2s;
        }

        .typing-indicator span:nth-child(3) {
          animation-delay: 0.4s;
        }

        @keyframes typing {
          0%, 60%, 100% {
            transform: scale(0.8);
            opacity: 0.5;
          }
          30% {
            transform: scale(1);
            opacity: 1;
          }
        }

        .quick-replies {
          padding: 0 1rem 1rem;
        }

        .quick-replies p {
          margin: 0 0 0.5rem 0;
          color: var(--gray-300);
          font-size: 0.8rem;
        }

        .quick-replies-grid {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .quick-reply {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(201, 153, 225, 0.3);
          color: var(--primary-light);
          padding: 0.5rem 0.75rem;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.8rem;
          text-align: left;
        }

        .quick-reply:hover {
          background: rgba(201, 153, 225, 0.2);
          border-color: var(--primary-light);
          transform: translateX(2px);
        }

        .chat-input {
          display: flex;
          padding: 1rem;
          border-top: 1px solid rgba(201, 153, 225, 0.2);
          gap: 0.5rem;
          background: rgba(0, 0, 0, 0.2);
        }

        .input-field {
          flex: 1;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(201, 153, 225, 0.3);
          border-radius: 20px;
          padding: 0.75rem 1rem;
          color: var(--white);
          font-size: 0.9rem;
          transition: all 0.3s ease;
        }

        .input-field::placeholder {
          color: var(--gray-300);
        }

        .input-field:focus {
          outline: none;
          border-color: var(--primary-light);
          background: rgba(255, 255, 255, 0.15);
        }

        .send-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary-purple), var(--primary-light));
          border: none;
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .send-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .send-btn:not(:disabled):hover {
          transform: scale(1.1);
        }

        .send-btn svg {
          width: 18px;
          height: 18px;
        }

        /* Custom scrollbar for chat messages */
        .chat-messages::-webkit-scrollbar {
          width: 4px;
        }

        .chat-messages::-webkit-scrollbar-track {
          background: transparent;
        }

        .chat-messages::-webkit-scrollbar-thumb {
          background: rgba(201, 153, 225, 0.3);
          border-radius: 2px;
        }

        @media (max-width: 768px) {
          .chatbot-container {
            bottom: 1rem;
            right: 1rem;
          }

          .chat-window {
            width: 320px;
            height: 450px;
            bottom: 70px;
          }
        }

        @media (max-width: 480px) {
          .chat-window {
            width: 280px;
            height: 400px;
            right: -20px;
          }
        }
      `}</style>
    </div>
  );
};

export default Chatbot;