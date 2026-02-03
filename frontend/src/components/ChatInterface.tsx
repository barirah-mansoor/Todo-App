import { useState, useRef, useEffect } from "react";
import { api } from "../services/api";
import VoiceInputManager from "../utils/voiceInput";

interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

interface ChatInterfaceProps {
  userId?: number;
}

export default function ChatInterface({ userId: propUserId }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: 'Hello! I\'m your AI assistant. You can ask me to create, list, update, or manage your tasks.',
      sender: 'ai',
      timestamp: new Date(Date.now() - 30000)
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const voiceInputRef = useRef<VoiceInputManager | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Initialize voice input manager
  useEffect(() => {
    try {
      voiceInputRef.current = new VoiceInputManager({
        lang: 'en-US',
        continuous: false,
        interimResults: true
      });
    } catch (error) {
      console.warn('Voice recognition not supported in this browser:', error);
    }

    scrollToBottom();
  }, [messages]);

  const handleVoiceInput = () => {
    if (!voiceInputRef.current) {
      alert('Voice recognition is not supported in your browser');
      return;
    }

    if (isListening) {
      voiceInputRef.current.stop();
      setIsListening(false);
      return;
    }

    setIsListening(true);
    voiceInputRef.current.start({
      onResult: (result) => {
        if (result.isFinal) {
          setInputValue(result.transcript);
          setIsListening(false);
        }
      },
      onError: (error) => {
        console.error('Voice recognition error:', error);
        setIsListening(false);
      },
      onStop: () => {
        setIsListening(false);
      }
    });
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Prioritize the passed propUserId, then try localStorage as fallback
      let userId = propUserId;

      if (!userId) {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          const user = JSON.parse(storedUser);
          userId = user.id;
        }
      }

      // If still no userId, default to 1 as absolute fallback
      const finalUserId = userId || 1;

      // Call the backend API to process the chat message
      const response = await api.chat(inputValue, finalUserId);

      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: response.response || "I processed your request.",
        sender: 'ai',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      console.error('Error processing chat message:', error);

      // Check if it's an authentication error
      const errorMessage = (error as Error).message;
      let responseText = `Sorry, I encountered an error processing your request: ${errorMessage}. Please try again.`;

      if (errorMessage.toLowerCase().includes('not authenticated') || errorMessage.includes('403') || errorMessage.includes('401')) {
        responseText = "Please log in first to use the AI assistant. Authentication is required to process your request.";
      }

      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'ai',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full w-full bg-transparent">
      {/* Cinematic Header */}
      <div className="p-5 border-b border-white/10 flex items-center justify-between bg-white/5 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-pulse"></div>
            <div className="absolute inset-0 bg-emerald-400 rounded-full animate-ping opacity-20"></div>
          </div>
          <div>
            <h2 className="text-lg font-bold text-white tracking-wide">AI Assistant</h2>
            <p className="text-[10px] text-gray-400 font-medium tracking-wider uppercase">Online • 3.3-70b-versatile</p>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar scroll-smooth">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex flex-col ${message.sender === 'user' ? 'items-end' : 'items-start'} animate-slide-up`}
          >
            <div
              className={`max-w-[85%] px-5 py-3.5 rounded-2xl backdrop-blur-md border ${message.sender === 'user'
                ? 'bg-blue-600/30 border-blue-400/30 text-white rounded-br-sm shadow-[0_0_15px_rgba(37,99,235,0.1)]'
                : 'bg-white/5 border-white/10 text-gray-200 rounded-bl-sm hover:bg-white/10 transition-colors'
                }`}
            >
              <div className="flex items-start gap-3">
                {message.sender === 'ai' && (
                  <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg transform -translate-y-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                )}
                <div className="space-y-1">
                  <p className="text-sm leading-relaxed antialiased font-light tracking-wide">{message.text}</p>
                  <p className={`text-[10px] ${message.sender === 'user' ? 'text-blue-200/70 text-right' : 'text-gray-500'}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start animate-pulse">
            <div className="px-5 py-4 rounded-2xl bg-white/5 border border-white/10 rounded-bl-sm">
              <div className="flex items-center gap-1.5">
                <div className="h-1.5 w-1.5 bg-indigo-400 rounded-full animate-bounce"></div>
                <div className="h-1.5 w-1.5 bg-indigo-400 rounded-full animate-bounce delay-100"></div>
                <div className="h-1.5 w-1.5 bg-indigo-400 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-5 border-t border-white/10 bg-black/10 backdrop-blur-md">
        <form onSubmit={handleSendMessage} className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative flex items-center gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask AI to manage tasks..."
              className="flex-1 pl-5 pr-12 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:bg-white/10 focus:border-blue-500/50 transition-all text-sm text-white placeholder:text-gray-500 w-full"
              disabled={isLoading}
            />

            <div className="absolute right-[4.5rem] top-1/2 -translate-y-1/2">
              <button
                type="button"
                onClick={handleVoiceInput}
                className={`p-2 rounded-xl transition-all hover:bg-white/10 ${isListening
                  ? 'text-red-400 animate-pulse'
                  : 'text-gray-400 hover:text-white'
                  }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
                </svg>
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="p-4 bg-blue-600 rounded-2xl shadow-lg shadow-blue-600/20 hover:bg-blue-500 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-white flex-shrink-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform rotate-90" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}