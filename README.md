# ChatFlow - Modern WhatsApp Clone 🚀

A beautiful, modern chat application built with HTML, CSS, and JavaScript. ChatFlow provides a WhatsApp-like experience with a clean, responsive design and smooth user interactions. Perfect for family conversations with adorable pet profile pictures and realistic chat simulations.

## ✨ Live Demo

[View Live Demo](https://your-username.github.io/chatflow)

## 🎯 Features

- **Modern UI/UX**: Clean, responsive design inspired by WhatsApp Web
- **Real-time Chat**: Send and receive messages with delivery status indicators
- **User Status**: Online/offline status with last seen timestamps
- **Message History**: Persistent chat history with proper timestamps
- **Unread Counts**: Track unread messages with notification badges
- **Search Functionality**: Search through chats and messages
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Family-Friendly**: Personalized conversations with family members
- **Cute Profile Pictures**: Adorable pets and nature images

## 🛠️ Tech Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Tailwind CSS
- **JavaScript**: Vanilla JS for functionality
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide Icons**: Beautiful, customizable icons

## 🚀 Getting Started

### Option 1: Run Locally
1. Clone the repository:
```bash
git clone https://github.com/your-username/chatflow.git
cd chatflow
```

2. Open `index.html` in your browser:
   - Double-click the file
   - Or drag and drop into your browser
   - Or right-click → "Open with" → Choose your browser

### Option 2: GitHub Pages
1. Fork this repository
2. Go to Settings → Pages
3. Select "Deploy from a branch"
4. Choose "main" branch
5. Your site will be live at `https://your-username.github.io/chatflow`

## 📱 How to Use

1. **Select a Chat**: Click on any user in the sidebar to start chatting
2. **Send Messages**: Type in the input field and press Enter or click the send button
3. **View Status**: See message delivery status with checkmarks
4. **Explore Features**: Try the search, emoji, and attachment buttons

## 🎨 Features in Detail

### Chat Interface
- **Sidebar**: Displays all chats with user avatars, names, and last messages
- **Chat Area**: Main messaging interface with message bubbles
- **Message Status**: Visual indicators for sent, delivered, and read messages
- **Real-time Updates**: Messages appear instantly with smooth animations

### User Experience
- **Responsive Design**: Adapts to different screen sizes
- **Smooth Animations**: Fade-in and slide-up animations for better UX
- **Auto-scroll**: Automatically scrolls to latest messages
- **Input Validation**: Prevents empty messages from being sent

### Mock Data
The application includes realistic mock data with:
- 5 family members with profile pictures
- Pre-existing conversations
- Various message statuses and timestamps
- Online/offline status indicators

## 📁 Project Structure

```
chatflow/
├── index.html          # Main application file
├── README.md           # Project documentation
└── .gitignore          # Git ignore file
```

## 🎯 Key Features

### Sidebar Component
- User profile header with status
- Search functionality
- Chat list with unread message counts
- Active chat highlighting

### ChatArea Component
- Chat header with participant info
- Message display area
- Message input with emoji and attachment buttons
- Auto-scroll to latest messages

### MessageBubble Component
- Different styling for sent vs received messages
- Message status indicators (checkmarks)
- Timestamp display
- Responsive design

## 🔧 Customization

### Adding New Users
Edit the `mockUsers` array in `index.html`:
```javascript
{
    id: '6',
    name: 'New User',
    avatar: 'https://your-image-url.com/image.jpg',
    status: 'online',
}
```

### Changing Colors
Modify the CSS variables in the `<style>` section:
```css
.message-sent {
    background-color: #your-color;
}
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Design inspired by WhatsApp Web
- Icons from Lucide React
- Sample images from Unsplash
- Built with modern web technologies

## 📞 Contact

- **GitHub**: [@your-username](https://github.com/your-username)
- **Email**: your-email@example.com

---

**ChatFlow** - Where conversations flow naturally! 💬✨

Made with ❤️ by Manvi 