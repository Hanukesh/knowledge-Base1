# Backend Quick Start Guide

## 🚀 Get Backend Running in 5 Minutes

### Step 1: Install Dependencies
```bash
cd knowledge-base-backend
npm install
```

### Step 2: Setup MongoDB

**Option A: Local MongoDB**
```bash
# Windows - Using MongoDB Community Server
# Download from: https://www.mongodb.com/try/download/community

# Start MongoDB
mongod

# Default connection in .env will work
MONGODB_URI=mongodb://localhost:27017/knowledge-base
```

**Option B: MongoDB Atlas (Cloud)**
```bash
# 1. Go to https://www.mongodb.com/cloud/atlas
# 2. Create free account and cluster
# 3. Get connection string
# 4. Add to .env:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/knowledge-base
```

### Step 3: Configure Environment
```bash
# Copy example file
copy .env.example .env

# Edit .env (Optional - defaults are already set)
# MONGODB_URI=mongodb://localhost:27017/knowledge-base
# PORT=5000
```

### Step 4: Start Server
```bash
# Development (auto-reload)
npm run dev

# Or Production
npm start
```

**You should see:**
```
✅ MongoDB Connected
🚀 Server running on port 5000
```

### Step 5: Test It

Open browser: **http://localhost:5000/api/health**

You should see:
```json
{
  "status": "OK",
  "message": "Knowledge Base Backend is running"
}
```

---

## 📝 Quick API Test

### Create an Article
```bash
curl -X POST http://localhost:5000/api/articles/create \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Getting Started",
    "content": "This is my first article with great content!",
    "createdBy": "John Doe",
    "role": "Trainer",
    "tags": ["tutorial", "getting-started"]
  }'
```

### Get Published Articles
```bash
curl http://localhost:5000/api/articles/published
```

### Search Articles
```bash
curl "http://localhost:5000/api/articles/search?q=tutorial"
```

### Get All Articles (Admin)
```bash
curl http://localhost:5000/api/articles
```

### Publish Article (Use ID from create response)
```bash
curl -X PATCH http://localhost:5000/api/articles/{article-id}/toggle-status
```

---

## 🔗 Connect Frontend to Backend

The frontend is already configured! 

File: `FrontendK/knowledge-base-frontend/src/api/articleApi.js`

**If backend is on different URL, update:**
```javascript
const API = axios.create({
  baseURL: "http://localhost:5000/api/articles"
});
```

---

## 📊 API Endpoints Reference

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/articles/published | Get published articles |
| GET | /api/articles | Get all articles (admin) |
| GET | /api/articles/:id | Get single article |
| POST | /api/articles/create | Create article |
| PUT | /api/articles/:id | Update article |
| DELETE | /api/articles/:id | Delete article |
| PATCH | /api/articles/toggle-status/:id | Toggle publish |
| GET | /api/articles/search?q=query | Search articles |
| PATCH | /api/articles/:id/like | Like article |
| GET | /api/health | Health check |

---

## 🐛 Troubleshooting

### "MongoDB Connection Error"
- [ ] Is `mongod` running? (for local)
- [ ] Check MONGODB_URI in .env
- [ ] For Atlas: Check IP whitelist
- [ ] Verify connection string format

### "Port 5000 already in use"
```bash
# Change PORT in .env
PORT=5001

# Or kill process
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### "Cannot find module"
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### "CORS Error from Frontend"
- Backend CORS is already enabled
- Verify frontend API URL points to correct backend
- Check both apps are running

---

## 📱 Test with Frontend

### Terminal 1: Backend
```bash
cd knowledge-base-backend
npm run dev
```

### Terminal 2: Frontend
```bash
cd knowledge-base-frontend
npm start
```

Both will be running:
- Frontend: **http://localhost:3000**
- Backend: **http://localhost:5000**

---

## 🎯 Next Steps

1. ✅ Backend running
2. ✅ MongoDB connected
3. ✅ Create your first article
4. ✅ Connect frontend
5. ✅ Test all features

### Ready for Production?

Before deploying:
- [ ] Add authentication (JWT)
- [ ] Add input validation
- [ ] Enable HTTPS
- [ ] Setup database backups
- [ ] Add error logging
- [ ] Test all endpoints
- [ ] Add rate limiting
- [ ] Setup monitoring

---

## 📚 Full Documentation

See `README.md` in this directory for:
- Complete API reference
- Database schema
- Error handling
- Deployment guide
- Performance tips
- Security considerations

---

**Backend Setup Complete! 🎉**

Your Knowledge Base API is running and ready for action! 🚀
