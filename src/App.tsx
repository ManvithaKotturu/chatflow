import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import { Chat, Message, User } from './types';
import { mockChats, currentUser, mockMessages } from './data/mockData';

const App: React.FC = () => {
  const [chats, setChats] = useState<Chat[]>(mockChats);
  const [currentChat, setCurrentChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    if (currentChat) {
      const chatMessages = mockMessages[currentChat.id] || [];
      setMessages(chatMessages);
    } else {
      setMessages([]);
    }
  }, [currentChat]);

  const handleChatSelect = (chat: Chat) => {
    setCurrentChat(chat);
    
    // Mark chat as read
    setChats(prevChats =>
      prevChats.map(c =>
        c.id === chat.id ? { ...c, unreadCount: 0 } : c
      )
    );
  };

  const handleSendMessage = (content: string) => {
    if (!currentChat) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      content,
      senderId: currentUser.id,
      timestamp: new Date(),
      type: 'text',
      status: 'sent',
    };

    // Add message to current messages
    setMessages(prev => [...prev, newMessage]);

    // Update chat's last message
    setChats(prevChats =>
      prevChats.map(chat =>
        chat.id === currentChat.id
          ? { ...chat, lastMessage: newMessage }
          : chat
      )
    );

    // Simulate message delivery and read status
    setTimeout(() => {
      setMessages(prev =>
        prev.map(msg =>
          msg.id === newMessage.id ? { ...msg, status: 'delivered' } : msg
        )
      );
    }, 1000);

    setTimeout(() => {
      setMessages(prev =>
        prev.map(msg =>
          msg.id === newMessage.id ? { ...msg, status: 'read' } : msg
        )
      );
    }, 2000);

    // Simulate reply from other user (for demo purposes)
    if (Math.random() > 0.7) {
      setTimeout(() => {
        const replies = [
          "That's interesting!",
          "I see what you mean.",
          "Thanks for sharing!",
          "Got it!",
          "Sounds good to me.",
          "I'll get back to you on that.",
          "Perfect!",
          "Let me think about it.",
        ];
        
        const replyMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: replies[Math.floor(Math.random() * replies.length)],
          senderId: currentChat.participants.find(p => p.id !== currentUser.id)!.id,
          timestamp: new Date(),
          type: 'text',
          status: 'sent',
        };

        setMessages(prev => [...prev, replyMessage]);
        
        setChats(prevChats =>
          prevChats.map(chat =>
            chat.id === currentChat.id
              ? { ...chat, lastMessage: replyMessage, unreadCount: chat.unreadCount + 1 }
              : chat
          )
        );
      }, 3000 + Math.random() * 5000);
    }
  };

  return (
    <div className="chat-container">
      <Sidebar
        chats={chats}
        currentUser={currentUser}
        currentChat={currentChat}
        onChatSelect={handleChatSelect}
      />
      <ChatArea
        chat={currentChat}
        currentUser={currentUser}
        messages={messages}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
};

export default App; 