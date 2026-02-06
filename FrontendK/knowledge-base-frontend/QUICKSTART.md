# 🚀 Quick Start Guide - Knowledge Base Frontend

## Installation & Setup (2 minutes)

### Step 1: Install Dependencies
```bash
cd knowledge-base-frontend
npm install
```

### Step 2: Start Development Server
```bash
npm start
```

The app will automatically open at **http://localhost:3000**

## 🎯 Quick Navigation

### Home Tab
- Welcome page with feature overview
- Quick action buttons to browse or search

### Articles Tab
- View all published articles
- See article titles, previews, tags, and author info
- Grid layout automatically adapts to screen size

### Search Tab
- Search articles by keywords
- Type a keyword and press Enter or click Search
- View matching results with snippets

### Create Tab
- Create new articles (saved as drafts)
- Fill in: Title, Content, Author, Role, Tags
- Click "Create Article" to save
- Use "Clear Form" to reset

### Admin Tab
- Manage all articles (published and drafts)
- Filter by status using the button tabs
- Publish/Unpublish articles with one click
- View article metadata and tags

## 📝 Example Usage

### Creating Your First Article
1. Click **Create** tab
2. Enter title: "Getting Started with Knowledge Base"
3. Enter content: "This is a test article..."
4. Select role: "Trainer" (or choose another)
5. Add tags: "tutorial, getting-started, help"
6. Click **Create Article**
7. Go to **Admin** tab to publish it

### Searching Articles
1. Click **Search** tab
2. Type a keyword (e.g., "tutorial")
3. Press Enter or click **Search**
4. Browse the results

### Publishing an Article
1. Go to **Admin** tab
2. Find your draft article
3. Click **Publish** button
4. Article appears in **Articles** tab

## 🔧 Configuration

### Change API URL
Edit `src/api/articleApi.js`:
```javascript
const API = axios.create({
  baseURL: "http://your-api-url:5000/api/articles"
});
```

## 📱 Features at a Glance

| Feature | Location | Description |
|---------|----------|-------------|
| **Browse Articles** | Articles Tab | View all published articles in grid |
| **Search** | Search Tab | Find articles by keywords |
| **Create** | Create Tab | Write new articles (saved as draft) |
| **Publish** | Admin Tab | Publish draft articles to public |
| **Filter** | Admin Tab | Filter by Published/Draft status |
| **Responsive** | All Tabs | Works on mobile, tablet, desktop |

## 🎨 Design Highlights

✨ **Modern Gradient Header** - Purple gradient with smooth navigation  
✨ **Beautiful Cards** - Hover effects and smooth animations  
✨ **Responsive Grid** - Auto-adjusts columns based on screen size  
✨ **Color-Coded Status** - Green (published), Yellow (draft), Gray (archived)  
✨ **Professional Forms** - Clean inputs with validation feedback  
✨ **Smooth Animations** - Subtle transitions and effects  

## 🐛 Troubleshooting

### Port 3000 Already in Use?
```bash
# Use a different port
PORT=3001 npm start
```

### API Connection Error?
- Check that backend server is running on `http://localhost:5000`
- Verify API URL in `src/api/articleApi.js`
- Check browser console for error details

### Articles Not Loading?
- Ensure backend API is accessible
- Check network tab in browser DevTools
- Verify API endpoint returns valid JSON

## 📚 File Structure

```
src/
├── App.js              ← Main app with navigation
├── App.css             ← Main styling
├── index.js            ← Entry point
├── index.css           ← Global styles
├── api/
│   └── articleApi.js   ← API configuration
└── components/
    ├── ArticleList.jsx / .css
    ├── CreateArticle.jsx / .css
    ├── SearchArticles.jsx / .css
    └── AdminPanel.jsx / .css
```

## 🎯 Next Steps

1. **Customize Colors** - Edit gradients in `App.css`
2. **Add More Fields** - Modify forms in component files
3. **Connect Real API** - Update `articleApi.js` with your backend
4. **Deploy** - Run `npm run build` and deploy to hosting

## 💡 Tips & Tricks

- **Keyboard Navigation**: Use Tab to navigate between elements
- **Form Submit**: Press Enter in search box to search
- **Status Filters**: Admin tab buttons show article counts
- **Responsive Design**: Resize browser to test mobile view
- **Clear Cache**: Ctrl+Shift+Delete to clear browser cache

## 🔐 API Endpoints (Expected)

```
GET    /api/articles/published     - Get all published articles
POST   /api/articles/create        - Create new article
GET    /api/articles/search?q=     - Search articles
GET    /api/articles/all           - Get all articles (admin)
PATCH  /api/articles/toggle-status/:id - Toggle publish/draft
```

## 📞 Support Resources

- Check **DESIGN_GUIDE.md** for detailed features
- See **DESIGN_SPECS.md** for design specifications
- Review **IMPLEMENTATION_SUMMARY.md** for architecture overview

## ✅ Checklist for First Run

- [ ] Dependencies installed (`npm install`)
- [ ] Backend server running on port 5000
- [ ] Development server started (`npm start`)
- [ ] Browser opened to http://localhost:3000
- [ ] Can navigate between all 5 tabs
- [ ] No console errors in DevTools

## 🎉 You're Ready!

Start exploring your Knowledge Base application. Happy learning! 📚

---

**Need help?** Check the console for error messages and verify your backend is running.
