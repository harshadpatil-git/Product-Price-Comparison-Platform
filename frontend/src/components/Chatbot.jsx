import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { FiMessageSquare, FiX, FiSend, FiUser, FiCpu } from "react-icons/fi";
import "./Chatbot.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! Paste a product link here, and I'll summarize its reviews and tell you about its target audience."
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const toggleChat = () => setIsOpen(!isOpen);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { sender: "user", text: userMessage }]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await axios.post(`${API}/chat`, { message: userMessage });
      const botReply = res.data.data.reply;
      
      setMessages(prev => [...prev, { sender: "bot", text: botReply }]);
    } catch (error) {
      setMessages(prev => [...prev, { sender: "bot", text: "Sorry, I'm having trouble connecting to the server right now." }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Helper to render markdown-like text (bold text rendering)
  const formatText = (text) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className="chatbot-container">
      {/* Floating Button */}
      {!isOpen && (
        <button className="chatbot-toggle-btn" onClick={toggleChat} aria-label="Open chat">
          <FiMessageSquare size={24} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window fade-in-up">
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <FiCpu size={20} />
              <h3>AI Assistant</h3>
            </div>
            <button className="chatbot-close-btn" onClick={toggleChat} aria-label="Close chat">
              <FiX size={20} />
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`chatbot-message ${msg.sender}`}>
                <div className="chatbot-message-avatar">
                  {msg.sender === "user" ? <FiUser size={16} /> : <FiCpu size={16} />}
                </div>
                <div className="chatbot-message-bubble">
                  {msg.text.split('\n').map((line, i) => (
                    <p key={i} style={{ minHeight: line === "" ? "0.5rem" : "auto" }}>
                      {formatText(line)}
                    </p>
                  ))}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="chatbot-message bot">
                 <div className="chatbot-message-avatar"><FiCpu size={16} /></div>
                 <div className="chatbot-message-bubble typing-indicator">
                    <span></span><span></span><span></span>
                 </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="chatbot-input-area" onSubmit={handleSend}>
            <input
              type="text"
              placeholder="Paste product URL..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
            />
            <button type="submit" disabled={!input.trim() || isLoading}>
              <FiSend size={18} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
