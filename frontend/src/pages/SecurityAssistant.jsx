
import { useState, useRef, useEffect } from "react";

import {
  Shield,
  Send,
  Bot,
  User,
  Trash2,
  Sparkles,
  MessageCircle
} from "lucide-react";

function SecurityAssistant() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);

  const messagesEndRef = useRef(null);

  // Load saved conversation from MongoDB
  useEffect(() => {
    const loadHistory = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/assistant/history",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to load chat history.");
        }

        const savedMessages = (data.messages || []).map(
          (message, index) => ({
            id: message._id || index,
            role: message.role,
            text: message.text
          })
        );

        setMessages(savedMessages);

      } catch (error) {
        setMessages([
          {
            id: Date.now(),
            role: "assistant",
            text: error.message || "Unable to load previous conversation."
          }
        ]);
      } finally {
        setHistoryLoading(false);
      }
    };

    loadHistory();
  }, []);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, loading, historyLoading]);

  // Send question to AI
  const handleSend = async () => {
    if (!question.trim() || loading || historyLoading) return;

    const currentQuestion = question.trim();

    const userMessage = {
      id: Date.now(),
      role: "user",
      text: currentQuestion
    };

    setMessages((prev) => [...prev, userMessage]);
    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/assistant/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`
          },
          body: JSON.stringify({
            question: currentQuestion
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to get AI response. Please try again."
        );
      }

      const aiMessage = {
        id: Date.now() + 1,
        role: "assistant",
        text: data.answer
      };

      setMessages((prev) => [...prev, aiMessage]);

    } catch (error) {
      const errorMessage = {
        id: Date.now() + 1,
        role: "assistant",
        text: error.message || "Something went wrong. Please try again."
      };

      setMessages((prev) => [...prev, errorMessage]);

    } finally {
      setLoading(false);
    }
  };

  // Clear conversation from MongoDB
  const handleClear = async () => {
    if (loading || historyLoading) return;

    try {
      const response = await fetch(
        "http://localhost:5000/api/assistant/history",
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to clear conversation.");
      }

      setMessages([]);
      setQuestion("");

    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          role: "assistant",
          text: error.message || "Unable to clear conversation."
        }
      ]);
    }
  };

  // Suggested questions
  const suggestions = [
    "How can I identify a phishing message?",
    "How do I protect my bank account?",
    "What is a suspicious website?",
    "How can I create a strong password?"
  ];

  return (
    <div className="dashboard-content security-assistant-page">

      <div className="welcome-section">
        <div>
          <h1>AI Security Assistant</h1>
          <p>
            Your personal AI assistant for cybersecurity and online safety.
          </p>
        </div>

        <div className="welcome-icon">
          <Shield size={30} />
        </div>
      </div>

      <div className="assistant-chat-card">

        <div className="assistant-chat-header">
          <div className="assistant-profile">
            <div className="assistant-avatar">
              <Bot size={24} />
            </div>

            <div>
              <h2>CyberShield AI</h2>
              <span>
                <span className="assistant-online-dot"></span>
                Security Assistant
              </span>
            </div>
          </div>

          <button
            className="assistant-clear-btn"
            onClick={handleClear}
            type="button"
            title="Clear conversation"
            disabled={loading || historyLoading}
          >
            <Trash2 size={18} />
          </button>
        </div>

        <div className="assistant-messages">

          {historyLoading && (
            <div className="assistant-welcome">
              <p>Loading previous conversation...</p>
            </div>
          )}

          {!historyLoading && messages.length === 0 && (
            <div className="assistant-welcome">
              <div className="assistant-welcome-icon">
                <Sparkles size={30} />
              </div>

              <h2>How can I help you today?</h2>

              <p>
                Ask me anything about cybersecurity, online fraud,
                phishing, and digital safety.
              </p>

              <div className="assistant-suggestions">
                {suggestions.map((item, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setQuestion(item)}
                    disabled={loading || historyLoading}
                  >
                    <MessageCircle size={16} />
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`assistant-message ${message.role}`}
            >
              <div className="message-avatar">
                {message.role === "user" ? (
                  <User size={18} />
                ) : (
                  <Bot size={18} />
                )}
              </div>

              <div className="message-content">
                <span>
                  {message.role === "user" ? "You" : "CyberShield AI"}
                </span>

                <p>{message.text}</p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="assistant-message assistant">
              <div className="message-avatar">
                <Bot size={18} />
              </div>

              <div className="message-content">
                <span>CyberShield AI</span>
                <p>Thinking...</p>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />

        </div>

        <div className="assistant-input-area">
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask anything about cybersecurity..."
            rows="1"
            disabled={loading || historyLoading}
          />

          <button
            onClick={handleSend}
            disabled={!question.trim() || loading || historyLoading}
            type="button"
            title="Send message"
          >
            <Send size={19} />
          </button>
        </div>

        <p className="assistant-footer-note">
          <Shield size={13} />
          AI-powered cybersecurity assistance by CyberShield AI.
        </p>

      </div>
    </div>
  );
}

export default SecurityAssistant;
