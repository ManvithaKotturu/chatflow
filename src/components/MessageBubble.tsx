import React from 'react';
import { Message } from '../types';
import { formatMessageTime } from '../utils/dateUtils';
import { Check, CheckCheck } from 'lucide-react';

interface MessageBubbleProps {
  message: Message;
  isOwnMessage: boolean;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isOwnMessage }) => {
  const getStatusIcon = () => {
    switch (message.status) {
      case 'sent':
        return <Check size={16} className="text-gray-400" />;
      case 'delivered':
        return <CheckCheck size={16} className="text-gray-400" />;
      case 'read':
        return <CheckCheck size={16} className="text-blue-500" />;
      default:
        return null;
    }
  };

  return (
    <div className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'} mb-2`}>
      <div
        className={`message-bubble ${
          isOwnMessage ? 'message-sent' : 'message-received'
        }`}
      >
        <div className="text-chat-text-primary text-sm">
          {message.content}
        </div>
        
        <div className={`flex items-center justify-end mt-1 space-x-1 ${
          isOwnMessage ? 'text-gray-500' : 'text-gray-400'
        }`}>
          <span className="text-xs">
            {formatMessageTime(message.timestamp)}
          </span>
          {isOwnMessage && getStatusIcon()}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble; 