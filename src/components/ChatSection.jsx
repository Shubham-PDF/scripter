import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const API_ENDPOINT = 'https://saarthak56778s.app.n8n.cloud/webhook/ec658d90-c0c3-4432-9322-9715ad0f76ba';

const ChatSection = () => {
  const [showHero, setShowHero] = useState(true);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [input, setInput] = useState('');
  const [action, setAction] = useState('content_creation');

  const handleSendMessage = async (message, actionType) => {
    if (!message.trim()) return;

    // Hide hero section if visible
    if (showHero) setShowHero(false);

    // Add user message
    setMessages(prev => [...prev, { text: message, type: 'user' }]);
    setIsLoading(true);

    try {
      console.log('Sending message:', message, 'Action:', actionType);

      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: message, action: actionType })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('Server response:', data);

      const reply = data.output || data.message || 'No response received';
      setMessages(prev => [...prev, { text: reply, type: 'bot' }]);
    } catch (err) {
      console.error('Error sending message:', err);
      setMessages(prev => [...prev, { text: 'Error connecting to server. Please try again.', type: 'bot' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSendMessage(input, action);
    setInput('');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sidebar */}
      <motion.div 
        className="fixed left-0 top-0 bottom-0 w-20 bg-neutral-900 flex items-center justify-center z-40"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.p 
          className="text-white text-xl font-light tracking-widest transform -rotate-90 whitespace-nowrap"
          style={{ fontFamily: 'Inter, sans-serif' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          SCRIPTER.ai
        </motion.p>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 ml-20 flex flex-col">
        <div className="flex-1 overflow-y-auto px-8 pt-16 pb-8">
          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              {showHero && (
                <motion.div
                  key="hero"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="text-center mb-12"
                >
                  <motion.h1
                    className="text-5xl md:text-6xl font-light text-neutral-800 mb-6 tracking-tight"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Hey, let's begin!
                  </motion.h1>
                  <motion.p
                    className="text-neutral-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Easily create or research content — share your reel link to get a ready-to-use script,
                    <br />
                    or explore trending ideas to craft the perfect reel from scratch.
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Chat Messages */}
            <motion.div layout className="space-y-4">
              <AnimatePresence>
                {messages.map((msg, idx) => (
                  <motion.div
                    key={`${idx}-${msg.type}`}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} mb-4`}
                  >
                    <div
                      className={`max-w-[80%] px-6 py-4 rounded-2xl ${
                        msg.type === 'user' 
                          ? 'bg-neutral-800 text-white rounded-br-md' 
                          : 'bg-neutral-100 text-neutral-800 rounded-bl-md'
                      }`}
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Loading indicator */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-neutral-100 px-6 py-4 rounded-2xl rounded-bl-md">
                    <div className="flex gap-1">
                      {[0, 0.1, 0.2].map((delay, index) => (
                        <motion.div
                          key={index}
                          className="w-2 h-2 bg-neutral-400 rounded-full"
                          animate={{ y: [0, -8, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Chat Input */}
        <div className="sticky bottom-0 px-8 pb-8 bg-gradient-to-t from-white via-white to-transparent pt-6">
          <div className="max-w-4xl mx-auto">
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              onSubmit={handleSubmit}
              className="flex items-center gap-4 bg-white/90 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-xl border border-neutral-200/80"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your query..."
                disabled={isLoading}
                className="flex-1 bg-transparent outline-none text-neutral-800 placeholder-neutral-500 text-base px-2 py-1"
              />
              <select
                value={action}
                onChange={(e) => setAction(e.target.value)}
                disabled={isLoading}
                className="bg-neutral-100 text-neutral-700 text-sm px-4 py-2.5 rounded-xl outline-none border-none cursor-pointer transition-colors hover:bg-neutral-200"
              >
                <option value="content_creation">Creation</option>
                <option value="content_research">Research</option>
              </select>
              <motion.button
                type="submit"
                disabled={isLoading || !input.trim()}
                whileHover={{ scale: isLoading || !input.trim() ? 1 : 1.05 }}
                whileTap={{ scale: isLoading || !input.trim() ? 1 : 0.95 }}
                className="bg-neutral-800 text-white p-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-colors hover:bg-neutral-900"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </motion.button>
            </motion.form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatSection;
