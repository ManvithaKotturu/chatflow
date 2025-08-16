import React from 'react';
import { Chat, User } from '../types';
import { formatChatTime } from '../utils/dateUtils';
import { Search, MoreVertical, Filter } from 'lucide-react';

interface SidebarProps {
  chats: Chat[];
  currentUser: User;
  currentChat: Chat | null;
  onChatSelect: (chat: Chat) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  chats,
  currentUser,
  currentChat,
  onChatSelect,
}) => {
  const getOtherParticipant = (chat: Chat): User => {
    return chat.participants.find(p => p.id !== currentUser.id)!;
  };

  const getChatName = (chat: Chat): string => {
    if (chat.isGroup) {
      return chat.groupName || 'Group Chat';
    }
    return getOtherParticipant(chat).name;
  };

  const getChatAvatar = (chat: Chat): string => {
    if (chat.isGroup) {
      return chat.groupAvatar || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=150&h=150&fit=crop&crop=face';
    }
    return getOtherParticipant(chat).avatar;
  };

  return (
    <div className="sidebar">
      {/* Header */}
      <div className="bg-primary-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-10 h-10 rounded-full"
            />
            <div>
              <h2 className="font-semibold">{currentUser.name}</h2>
              <p className="text-sm text-primary-100">Online</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 hover:bg-primary-500 rounded-full transition-colors">
              <Filter size={20} />
            </button>
            <button className="p-2 hover:bg-primary-500 rounded-full transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="p-4 border-b border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search or start new chat"
            className="w-full pl-10 pr-4 py-2 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {chats.map((chat) => {
          const otherUser = getOtherParticipant(chat);
          const isActive = currentChat?.id === chat.id;
          
          return (
            <div
              key={chat.id}
              onClick={() => onChatSelect(chat)}
              className={`flex items-center p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                isActive ? 'bg-gray-100' : ''
              }`}
            >
              <div className="relative">
                <img
                  src={getChatAvatar(chat)}
                  alt={getChatName(chat)}
                  className="w-12 h-12 rounded-full"
                />
                {otherUser.status === 'online' && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                )}
              </div>
              
              <div className="flex-1 ml-4 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-chat-text-primary truncate">
                    {getChatName(chat)}
                  </h3>
                  {chat.lastMessage && (
                    <span className="text-xs text-chat-text-secondary">
                      {formatChatTime(chat.lastMessage.timestamp)}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center justify-between mt-1">
                  <p className="text-sm text-chat-text-secondary truncate flex-1">
                    {chat.lastMessage ? (
                      chat.lastMessage.senderId === currentUser.id ? (
                        `You: ${chat.lastMessage.content}`
                      ) : (
                        chat.lastMessage.content
                      )
                    ) : (
                      'No messages yet'
                    )}
                  </p>
                  {chat.unreadCount > 0 && (
                    <span className="ml-2 bg-primary-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                      {chat.unreadCount}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar; 