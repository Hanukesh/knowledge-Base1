# 📚 Knowledge Base Frontend

A modern, professional Knowledge Base web application built with React. This application allows users to browse, search, create, and manage articles in an organized and user-friendly interface.

## ✨ Features

### 🏠 Home Page
- Beautiful hero section with welcome message
- Quick action buttons to browse and search
- Statistics cards showcasing key features

### 📚 Articles Page
- Browse all published articles
- Grid layout with article cards
- View article titles, previews, tags, authors, and dates
- Responsive design for all devices

### 🔍 Search Page
- Search articles by keywords
- Real-time search results
- Display relevant articles with metadata
- User-friendly search interface

### ✍️ Create Article Page
- Form to create new articles
- Input fields for title, content, author, role, and tags
- Form validation and user feedback
- Success/error messages

### ⚙️ Admin Panel
- View all articles (published and drafts)
- Filter articles by status (All, Published, Draft)
- Publish/Unpublish articles
- Display article metadata (author, role, tags, dates)
- Beautiful card-based layout

## 🎨 Design Highlights

- **Modern UI**: Gradient backgrounds, smooth animations, and professional color scheme
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Intuitive Navigation**: Easy-to-use tab-based navigation
- **Beautiful Components**: Card-based layouts with hover effects
- **Accessibility**: Clear labels, proper contrast, and semantic HTML
- **Performance**: Optimized loading states and error handling

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Navigate to the project directory**
   ```bash
   cd knowledge-base-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

   The application will open automatically at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

## 📁 Project Structure

```
src/
├── App.js                 # Main application component
├── App.css                # Main styling
├── index.js               # React entry point
├── index.css              # Global styles
├── api/
│   └── articleApi.js      # API client for articles
└── components/
    ├── ArticleList.jsx    # Display published articles
    ├── ArticleList.css
    ├── CreateArticle.jsx  # Create new articles
    ├── CreateArticle.css
    ├── SearchArticles.jsx # Search functionality
    ├── SearchArticles.css
    ├── AdminPanel.jsx     # Admin management
    └── AdminPanel.css
```

## 🎯 Navigation

The application uses a tab-based navigation system:

1. **Home** - Welcome page with feature overview
2. **Articles** - Browse all published articles
3. **Search** - Search for articles by keywords
4. **Create** - Create new articles (saved as drafts)
5. **Admin** - Manage all articles and their status

## 🔧 Configuration

The API base URL is configured in `src/api/articleApi.js`:
```javascript
const API = axios.create({
  baseURL: "http://localhost:5000/api/articles"
});
```

Update this URL to match your backend server address.

## 📝 Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (irreversible)

## 🛠️ Technologies Used

- **React** - UI library
- **Axios** - HTTP client
- **CSS3** - Styling with Flexbox and Grid
- **JavaScript ES6+** - Modern JavaScript features

## 📱 Responsive Design

The application is fully responsive with breakpoints at:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎨 Color Scheme

- Primary: `#667eea` and `#764ba2` (gradient)
- Background: `#f5f7fa`
- Text: `#333` (dark), `#666` (medium), `#999` (light)
- Success: `#d4edda`
- Warning: `#fff3cd`
- Error: `#f8d7da`

## 🚀 Future Enhancements

- User authentication and authorization
- Article categories and filtering
- Comment system
- Article ratings and reviews
- Rich text editor for content creation
- Image uploads
- Article sharing features
- Dark mode toggle
- User profiles

## 📖 Usage Examples

### Creating an Article
1. Click on the "Create" tab
2. Fill in the article title and content
3. Add author information and select a role
4. Add tags (comma-separated)
5. Click "Create Article" to save as draft
6. Go to Admin panel to publish when ready

### Searching Articles
1. Click on the "Search" tab
2. Enter keywords in the search box
3. Click "Search" or press Enter
4. Browse the matching articles
5. Click on any article card to read more

### Managing Articles (Admin)
1. Click on the "Admin" tab
2. Use filter buttons to view articles by status
3. Click "Publish" to publish a draft article
4. Click "Unpublish" to make an article a draft again

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Support

For issues, questions, or suggestions, please refer to the project documentation or contact the development team.

---

**Happy exploring! 🎉**
