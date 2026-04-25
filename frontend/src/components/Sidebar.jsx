import { useState } from "react";

function Sidebar() {
  const [chats, setChats] = useState([
    { id: 1, title: "New chat", preview: "What can you help me with?" },
    { id: 2, title: "Weather Query", preview: "What's the weather like today?" },
    { id: 3, title: "Programming Help", preview: "How do I create a React app?" },
  ]);

  const [activeChat, setActiveChat] = useState(1);

  const newChat = () => {
    const newChatItem = {
      id: Date.now(),
      title: "New chat",
      preview: "Start a new conversation..."
    };
    setChats([newChatItem, ...chats]);
    setActiveChat(newChatItem.id);
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <button className="new-chat-btn" onClick={newChat}>
          <span>+</span> New chat
        </button>
      </div>
      
      <div className="chat-list">
        {chats.map((chat) => (
          <div
            key={chat.id}
            className={`chat-item ${activeChat === chat.id ? 'active' : ''}`}
            onClick={() => setActiveChat(chat.id)}
          >
            <div className="chat-title">{chat.title}</div>
            <div className="chat-preview">{chat.preview}</div>
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <button className="sidebar-btn">Clear conversations</button>
        <button className="sidebar-btn">Settings</button>
      </div>
    </div>
  );
}

export default Sidebar;