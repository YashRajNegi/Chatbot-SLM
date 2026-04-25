import InputBox from "./InputBox";
import Message from "./Message";
import ThinkingIndicator from "./ThinkingIndicator";
import { useState, useEffect } from "react";

function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const [isThinking, setIsThinking] = useState(false);
  const [threadId, setThreadId] = useState(() => {
    // Generate a unique threadId on first load
    return 'thread_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  });

  return (
    <div className="chat-window">
      <div className="messages">
        {messages.map((msg, index) => (
          <Message key={index} text={msg.text} sender={msg.sender} />
        ))}
        {isThinking && <ThinkingIndicator />}
      </div>

      <InputBox 
        setMessages={setMessages} 
        setIsThinking={setIsThinking}
        threadId={threadId}
      />
    </div>
  );
}

export default ChatWindow;