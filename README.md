# ChatGPPO - AI Chatbot with Web Search

A modern, ChatGPT-inspired chatbot interface with real-time web search capabilities, built with React and Node.js.

## 🚀 Features

- **ChatGPT-like UI**: Dark theme with centered, professional interface
- **Real-time Web Search**: Integrated with Tavily API for current information
- **Thread-based Conversations**: Maintains conversation context using threadId
- **Rich Text Formatting**: Supports headings, bullet points, and code blocks
- **Responsive Design**: Optimized for desktop use with centered layout
- **Thinking Indicator**: Visual feedback during AI processing
- **Error Handling**: Graceful error states with user-friendly messages

## 🛠️ Tech Stack

### Frontend
- **React**: Modern UI framework
- **Axios**: HTTP client for API requests
- **CSS**: Custom styling with ChatGPT-inspired dark theme

### Backend
- **Node.js**: Runtime environment
- **Express**: Web framework
- **Groq SDK**: AI model integration (Llama 3.3 70B)
- **Tavily API**: Real-time web search
- **Node-cache**: Conversation memory management
- **CORS**: Cross-origin resource sharing

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Groq API key
- Tavily API key

## 🚀 Installation

### 1. Clone the Repository
```bash
git clone <repository-url>
cd chatbot-SLM
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### 4. Set Up Environment Variables
Create a `.env` file in the `backend` directory:

```env
GROQ_API_KEY=your_groq_api_key_here
TAVILY_API_KEY=your_tavily_api_key_here
```

### 5. Get API Keys

#### Groq API Key
1. Visit [Groq Console](https://console.groq.com/)
2. Sign up or log in
3. Navigate to API Keys
4. Create a new API key
5. Copy the key to your `.env` file

#### Tavily API Key
1. Visit [Tavily Dashboard](https://tavily.com/dashboard)
2. Sign up or log in
3. Navigate to API Keys
4. Create a new API key
5. Copy the key to your `.env` file

## 🏃‍♂️ Running the Application

### Start the Backend Server
```bash
cd backend
npm run dev
```
The backend will start on `http://localhost:5000`

### Start the Frontend
```bash
cd frontend
npm run dev
```
The frontend will start on `http://localhost:5173`

## 📦 Docker

### Build the Docker image
From the repository root:
```bash
docker build -t server .
```

### Run the Docker container
Expose the backend port from the container to a host port:
```bash
docker run -p 3000:5000 server
```
Then open `http://localhost:3000` in your browser.

If port `3000` is already in use, choose another host port:
```bash
docker run -p 3001:5000 server
```
Then open `http://localhost:3001`.

## 🎯 Usage

1. Open your browser and navigate to `http://localhost:5173`
2. Type your message in the input field
3. Press Enter or click the send button
4. The AI will respond with:
   - Direct answers for general knowledge
   - Web search results for current information
   - Formatted responses with headings and code blocks

## 🏗️ Project Structure

```
chatbot-SLM/
├── backend/
│   ├── chatBot.js          # Core chatbot logic with AI and web search
│   ├── index.js            # Express server setup
│   ├── package.json        # Backend dependencies
│   └── .env                # Environment variables (API keys)
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatWindow.jsx    # Main chat interface
│   │   │   ├── InputBox.jsx      # Message input component
│   │   │   ├── Message.jsx       # Message display with rich text
│   │   │   └── ThinkingIndicator.jsx # Loading state indicator
│   │   ├── App.jsx              # Main application component
│   │   └── index.css            # ChatGPT-inspired styling
│   └── package.json             # Frontend dependencies
└── README.md                    # This file
```

## 🔧 Configuration

### Backend Configuration
- **Port**: 5000 (configurable in `backend/index.js`)
- **Cache TTL**: 24 hours (configurable in `backend/chatBot.js`)
- **Max Iterations**: 5 (prevents infinite loops)
- **AI Model**: Llama 3.3 70B Versatile

### Frontend Configuration
- **API Endpoint**: `http://localhost:5000/chat`
- **Thinking Delay**: 1 second (shows thinking indicator for longer responses)
- **Message Container**: 750px max width, centered
- **AI Response Width**: 450px max width, centered

## 🎨 UI Features

### Message Styling
- **User Messages**: Right-aligned, burnt-orange bubbles (#bf4e1e)
- **AI Responses**: Left-aligned, plain text with rich formatting
- **Code Blocks**: Dark background with syntax highlighting
- **Headings**: Emoji icons with horizontal rules
- **Bullet Points**: Clean, indented lists

### Layout
- **Centered Container**: 750px max width for chat area
- **Responsive Design**: Optimized for desktop viewing
- **Dark Theme**: #1a1a1a background with #e8e8e8 text
- **Professional Spacing**: Tight, uniform gaps between messages

## 🔍 API Endpoints

### POST /chat
**Request Body:**
```json
{
  "message": "Your message here",
  "threadId": "unique_thread_id"
}
```

**Response:**
```json
{
  "message": "AI response here"
}
```

### GET /
**Response:** "Hello from ChatGPPO !"

## 🧠 AI Capabilities

### Core Features
- **General Knowledge**: Answers based on training data
- **Web Search**: Real-time information for current events
- **Brief Responses**: Concise, essential information only
- **Context Memory**: Maintains conversation history per thread

### Web Search Integration
- **Automatic**: AI decides when to search the web
- **Real-time**: Current information from live sources
- **Error Handling**: Graceful fallback if search fails
- **Loop Prevention**: Maximum 5 iterations to prevent infinite loops

## 🐛 Troubleshooting

### Common Issues

#### 1. "Cannot find package 'react'" Error
**Solution:** Make sure you're in the correct directory when running commands
```bash
cd backend  # For backend commands
cd frontend # For frontend commands
```

#### 2. API Key Errors
**Solution:** Verify your `.env` file contains correct API keys
```bash
# Check .env file exists in backend directory
ls backend/.env
# Verify API keys are correct
cat backend/.env
```

#### 3. Port Conflicts
**Solution:** Change the port in `backend/index.js`
```javascript
app.listen(3001, () => {
  console.log("Server is running on port 3001");
});
```

#### 4. CORS Issues
**Solution:** Ensure CORS is properly configured in backend
```javascript
app.use(cors());
```

#### 5. Web Search Not Working
**Solution:** Check Tavily API key and internet connection
```bash
# Test Tavily API key
curl -X POST "https://api.tavily.com/search" \
  -H "Authorization: Bearer YOUR_TAVILY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query": "test search"}'
```

## 📝 Development

### Adding New Features
1. **Backend**: Add new functions in `backend/chatBot.js`
2. **Frontend**: Create new components in `frontend/src/components/`
3. **Styling**: Update `frontend/src/index.css` for UI changes

### Code Style
- **ES6 Modules**: Use `import/export` syntax
- **Async/Await**: For API calls and async operations
- **Error Handling**: Try-catch blocks for robust error management
- **Component Structure**: Separate concerns with React components

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is for educational purposes. Please ensure you have proper licenses for all dependencies and API usage.

## 🙏 Acknowledgments

- **Groq**: For providing the AI model API
- **Tavily**: For web search capabilities
- **ChatGPT**: For UI inspiration and design patterns
- **React Community**: For excellent tools and libraries

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Verify your API keys are correct
3. Ensure both frontend and backend are running
4. Check browser console for error messages
5. Review server logs for backend errors

---

**Happy Chatting! 🤖**
