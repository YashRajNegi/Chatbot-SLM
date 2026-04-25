import { useState } from "react";
import axios from "axios";

function InputBox({ setMessages, setIsThinking, threadId }) {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = { text: input, sender: "user" };
    
    // show user message instantly
    setMessages(prev => [...prev, userMessage]);
    
    const currentInput = input;
    setInput("");
    setIsLoading(true);

    // Only show thinking after 1 second delay
    const thinkingTimer = setTimeout(() => {
      setIsThinking(true);
    }, 1000);

    try {
      const res = await axios.post("http://localhost:5000/chat", {
        message: currentInput,
        threadId: threadId
      });

      const botMessage = {
        text: res.data.message,
        sender: "bot"
      };

      setMessages(prev => [...prev, botMessage]);

    } catch (error) {
      console.error(error);

      setMessages(prev => [
        ...prev,
        { text: "*Error fetching response. Please try again.*", sender: "bot" }
      ]);
    } finally {
      setIsLoading(false);
      clearTimeout(thinkingTimer); // Cancel thinking timer
      setIsThinking(false); // Stop thinking state
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="input-box">
      <div className="input-container">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Send a message..."
          disabled={isLoading}
          rows={1}
          className="message-input"
        />
        <button 
          onClick={sendMessage} 
          disabled={isLoading || !input.trim()}
          className="send-button"
        >
          {isLoading ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="loading-spinner">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="31.416" strokeDashoffset="31.416">
                <animate attributeName="stroke-dashoffset" dur="1s" repeatCount="indefinite" from="31.416" to="0"/>
              </circle>
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </button>
      </div>
      
      <div className="input-footer">
        <span>ChatGPPO can make mistakes. Consider checking important information.</span>
      </div>
    </div>
  );
}

export default InputBox;