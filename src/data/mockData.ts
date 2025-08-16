import { User, Chat, Message } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    status: 'online',
  },
  {
    id: '2',
    name: 'Jane Smith',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    status: 'online',
  },
  {
    id: '3',
    name: 'Mike Johnson',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    status: 'away',
    lastSeen: '2 minutes ago',
  },
  {
    id: '4',
    name: 'Sarah Wilson',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    status: 'offline',
    lastSeen: '1 hour ago',
  },
  {
    id: '5',
    name: 'David Brown',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    status: 'online',
  },
];

export const currentUser: User = {
  id: 'current',
  name: 'You',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
  status: 'online',
};

export const mockMessages: { [chatId: string]: Message[] } = {
  '1': [
    {
      id: '1',
      content: 'Hey! How are you doing?',
      senderId: '1',
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      type: 'text',
      status: 'read',
    },
    {
      id: '2',
      content: 'I\'m doing great! Just finished working on a new project.',
      senderId: 'current',
      timestamp: new Date(Date.now() - 1000 * 60 * 4),
      type: 'text',
      status: 'read',
    },
    {
      id: '3',
      content: 'That sounds exciting! What kind of project?',
      senderId: '1',
      timestamp: new Date(Date.now() - 1000 * 60 * 3),
      type: 'text',
      status: 'read',
    },
    {
      id: '4',
      content: 'It\'s a chat application called ChatFlow. Pretty cool stuff!',
      senderId: 'current',
      timestamp: new Date(Date.now() - 1000 * 60 * 2),
      type: 'text',
      status: 'delivered',
    },
  ],
  '2': [
    {
      id: '5',
      content: 'Hi Jane! Do you want to grab coffee later?',
      senderId: 'current',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      type: 'text',
      status: 'read',
    },
    {
      id: '6',
      content: 'Sure! That sounds great. What time works for you?',
      senderId: '2',
      timestamp: new Date(Date.now() - 1000 * 60 * 25),
      type: 'text',
      status: 'read',
    },
  ],
  '3': [
    {
      id: '7',
      content: 'Mike, did you review the latest design mockups?',
      senderId: 'current',
      timestamp: new Date(Date.now() - 1000 * 60 * 60),
      type: 'text',
      status: 'delivered',
    },
  ],
  '4': [
    {
      id: '8',
      content: 'Sarah, thanks for the feedback on the presentation!',
      senderId: 'current',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      type: 'text',
      status: 'read',
    },
    {
      id: '9',
      content: 'You\'re welcome! It was really well done.',
      senderId: '4',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1.5),
      type: 'text',
      status: 'read',
    },
  ],
  '5': [
    {
      id: '10',
      content: 'David, are you free for a quick call tomorrow?',
      senderId: 'current',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
      type: 'text',
      status: 'read',
    },
  ],
};

export const mockChats: Chat[] = [
  {
    id: '1',
    participants: [mockUsers[0], currentUser],
    lastMessage: mockMessages['1'][mockMessages['1'].length - 1],
    unreadCount: 0,
    isGroup: false,
  },
  {
    id: '2',
    participants: [mockUsers[1], currentUser],
    lastMessage: mockMessages['2'][mockMessages['2'].length - 1],
    unreadCount: 0,
    isGroup: false,
  },
  {
    id: '3',
    participants: [mockUsers[2], currentUser],
    lastMessage: mockMessages['3'][mockMessages['3'].length - 1],
    unreadCount: 1,
    isGroup: false,
  },
  {
    id: '4',
    participants: [mockUsers[3], currentUser],
    lastMessage: mockMessages['4'][mockMessages['4'].length - 1],
    unreadCount: 0,
    isGroup: false,
  },
  {
    id: '5',
    participants: [mockUsers[4], currentUser],
    lastMessage: mockMessages['5'][mockMessages['5'].length - 1],
    unreadCount: 0,
    isGroup: false,
  },
]; 