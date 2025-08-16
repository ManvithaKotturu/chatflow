import React from 'react';
import { Chat, User } from '../types';
import { Phone, Video, Search, MoreVertical } from 'lucide-react';

interface ChatHeaderProps {
  chat: Chat;
  currentUser: User;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ chat, currentUser }) => {
  const getOtherParticipant = (): User => {
    return chat.participants.find(p => p.id !== currentUser.id)!;
  };

  const getChatName = (): string => {
    if (chat.isGroup) {
      return chat.groupName || 'Group Chat';
    }
    return getOtherParticipant().name;
  };

  const getChatAvatar = (): string => {
    if (chat.isGroup) {
      return chat.groupAvatar || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=150&h=150&fit=crop&crop=face';
    }
    return getOtherParticipant().avatar;
  };

  const getStatusText = (): string => {
    if (chat.isGroup) {
      return `${chat.participants.length} members`;
    }
    
    const otherUser = getOtherParticipant();
    if (otherUser.status === 'online') {
      return 'online';
    } else if (otherUser.lastSeen) {
      return `last seen ${otherUser.lastSeen}`;
    } else {
      return 'offline';
    }
  };

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <img
              src={getChatAvatar()}
              alt={getChatName()}
              className="w-10 h-10 rounded-full"
            />
            {!chat.isGroup && getOtherParticipant().status === 'online' && (
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            )}
          </div>
          
          <div>
            <h2 className="font-semibold text-chat-text-primary">
              {getChatName()}
            </h2>
            <p className="text-sm text-chat-text-secondary">
              {getStatusText()}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Search size={20} className="text-chat-text-secondary" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Phone size={20} className="text-chat-text-secondary" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Video size={20} className="text-chat-text-secondary" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <MoreVertical size={20} className="text-chat-text-secondary" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatHeader; 