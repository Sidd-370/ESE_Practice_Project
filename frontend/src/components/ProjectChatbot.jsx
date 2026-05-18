import { useState } from "react";

import API from "../api/api";

import "../styles/Chatbot.css";

function ProjectChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! I can help you with candidate registration, shortlisting, saved candidates, and AI interview questions.",
    },
  ]);

  const sendMessage = async (e) => {
    e.preventDefault();

    const userMessage = message.trim();

    if (!userMessage) {
      return;
    }

    setMessage("");
    setLoading(true);
    setMessages((currentMessages) => [
      ...currentMessages,
      { role: "user", text: userMessage },
    ]);

    try {
      const res = await API.post("/ai/chat", {
        message: userMessage,
      });

      setMessages((currentMessages) => [
        ...currentMessages,
        { role: "bot", text: res.data.reply },
      ]);
    } catch (error) {
      console.log(error);
      setMessages((currentMessages) => [
        ...currentMessages,
        {
          role: "bot",
          text:
            error.response?.data?.message ||
            "I could not answer right now. Please check the backend or OpenRouter credits.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chatbot">
      {isOpen && (
        <section className="chat-window">
          <div className="chat-header">
            <div>
              <h2>Project AI Chat</h2>
              <p>Candidate shortlisting help</p>
            </div>
            <button type="button" onClick={() => setIsOpen(false)}>
              Close
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((item, index) => (
              <div className={`chat-message ${item.role}`} key={index}>
                {item.text}
              </div>
            ))}

            {loading && (
              <div className="chat-message bot">
                Thinking...
              </div>
            )}
          </div>

          <form className="chat-form" onSubmit={sendMessage}>
            <input
              type="text"
              placeholder="Ask about this project..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button type="submit" disabled={loading}>
              Send
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="chat-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "Hide Chat" : "AI Chat"}
      </button>
    </div>
  );
}

export default ProjectChatbot;
