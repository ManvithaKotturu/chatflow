import React, { useState, useRef, useEffect } from 'react';
import { Chat, Message, User } from '../types';
import ChatHeader from './ChatHeader';
import MessageBubble from './MessageBubble';
import { Send, Smile, Paperclip, Mic } from 'lucide-react';

interface ChatAreaProps {
  chat: Chat | null;
  currentUser: User;
  messages: Message[];
  onSendMessage: (content: string) => void;
}

const ChatArea: React.FC<ChatAreaProps> = ({
  chat,
  currentUser,
  messages,
  onSendMessage,
}) => {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onSendMessage(newMessage.trim());
      setNewMessage('');
    }
  };

  if (!chat) {
    return (
      <div className="chat-area flex items-center justify-center">
        <div className="text-center text-chat-text-secondary">
          <div className="text-6xl mb-4">💬</div>
          <h2 className="text-2xl font-semibold mb-2">Welcome to ChatFlow</h2>
          <p className="text-lg">Select a chat to start messaging</p>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-area">
      <ChatHeader chat={chat} currentUser={currentUser} />
      
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 bg-chat-bg">
        <div className="space-y-2">
          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              isOwnMessage={message.senderId === currentUser.id}
            />
          ))}
        </div>
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="input-area">
        <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
          <button
            type="button"
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <Smile size={20} className="text-chat-text-secondary" />
          </button>
          
          <button
            type="button"
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <Paperclip size={20} className="text-chat-text-secondary" />
          </button>
          
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message"
            className="flex-1 message-input"
          />
          
          {newMessage.trim() ? (
            <button
              type="submit"
              className="p-2 bg-primary-500 hover:bg-primary-600 text-white rounded-full transition-colors"
            >
              <Send size={20} />
            </button>
          ) : (
            <button
              type="button"
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <Mic size={20} className="text-chat-text-secondary" />
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

export default ChatArea; 