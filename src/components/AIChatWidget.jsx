import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Loader2 } from 'lucide-react';
import { sendMessageToAI } from '../services/aiService';
import './AIChatWidget.css';

const AIChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi there! Looking for anything specific?", isAi: true }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isLoading]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;
    
    const userMsg = inputValue.trim();
    setMessages(prev => [...prev, { id: Date.now(), text: userMsg, isAi: false }]);
    setInputValue('');
    setIsLoading(true);
    
    // Call the actual AI API
    const history = messages.map(m => ({ role: m.isAi ? 'assistant' : 'user', content: m.text }));
    const response = await sendMessageToAI(userMsg, history);
    
    setMessages(prev => [...prev, { 
      id: Date.now() + 1, 
      text: response.reply, 
      isAi: true 
    }]);
    
    setIsLoading(false);
  };

  return (
    <div className={`chat-widget ${isOpen ? 'open' : ''}`}>
      {!isOpen ? (
        <button className="chat-trigger flex-center" onClick={() => setIsOpen(true)}>
          <MessageSquare size={24} color="white" />
        </button>
      ) : (
        <div className="chat-window glass-panel">
          <div className="chat-header flex-between">
            <div className="flex-center" style={{gap: '0.75rem'}}>
              <div className="ai-avatar">AI</div>
              <div>
                <h4 style={{ margin: 0, fontSize: '0.95rem' }}>Lumina Assistant</h4>
                <small style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>Online</small>
              </div>
            </div>
            <button className="close-btn flex-center" onClick={() => setIsOpen(false)}>
              <X size={20} />
            </button>
          </div>
          <div className="chat-body">
            {messages.map((msg) => (
              <div key={msg.id} className={`message ${msg.isAi ? 'ai' : 'user'}`}>
                {msg.text}
              </div>
            ))}
            {isLoading && (
              <div className="message ai flex-center typing-indicator" style={{gap: '0.5rem', alignSelf: 'flex-start'}}>
                <Loader2 size={16} className="spin-animation" />
                <span>Typing...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <form className="chat-footer flex-center" onSubmit={handleSend}>
            <input 
              type="text" 
              placeholder="Ask anything..." 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button type="submit" className="send-btn flex-center" disabled={!inputValue.trim()}>
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
export default AIChatWidget;
