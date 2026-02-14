# Quick Start Guide

## 🎯 Getting Started in 5 Minutes

### Step 1: Get NewsAPI Key
1. Go to https://newsapi.org
2. Sign up for free
3. Copy your API key

### Step 2: Setup Backend

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file and add your NewsAPI key
cat > .env << EOF
MONGODB_URI=mongodb://localhost:27017/news-aggregator
PORT=5000
NODE_ENV=development
NEWSAPI_KEY=YOUR_API_KEY_HERE
NEWSAPI_BASE_URL=https://newsapi.org/v2
CACHE_EXPIRY=3600000
EOF

# Make sure MongoDB is running, then start the server
npm run dev
```

### Step 3: Setup Frontend

```bash
# In a new terminal, navigate to client directory
cd client

# Install dependencies
npm install

# Start the React app
npm start
```

### Step 4: Access the Application

Open your browser and go to `http://localhost:3000`

## 🔧 Without Local MongoDB

If you don't have MongoDB installed locally, you can:

1. **Use MongoDB Atlas (Cloud)**
   - Visit https://www.mongodb.com/cloud/atlas
   - Create free cluster
   - Get connection string
   - Update MONGODB_URI in `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/news-aggregator
   ```

2. **Docker (if installed)**
   ```bash
   docker run -d -p 27017:27017 --name mongodb mongo
   ```

## ✅ Verify Everything Works

1. Backend should show: "Server running on http://localhost:5001"
2. Frontend should open automatically at http://localhost:3000
3. Try searching for articles - should display results
4. Check "cached" indicator on next search with same filters

## 📦 What Each Component Does

- **Server**: Handles API requests, manages MongoDB cache, fetches from NewsAPI
- **Client**: Beautiful UI for searching and filtering articles
- **Database**: Stores cached articles for faster retrieval

## 🚨 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| "Cannot GET /health" | Backend not running, start with `npm run dev` in server folder |
| "No articles found" | Check API key is valid and has quota remaining |
| "CORS error" | Ensure backend runs on 5001, frontend on 3000 |
| "MongoDB connection error" | Check MongoDB is running or connection string is correct |

## 📊 Testing the API Directly

Use curl or Postman to test:

```bash
# Get all articles
curl "http://localhost:5000/api/articles"

# Search for articles
curl "http://localhost:5000/api/articles?keyword=technology"

# Filter by category
curl "http://localhost:5000/api/articles?category=business"

# Get categories
curl "http://localhost:5000/api/categories"

# Get cached articles
curl "http://localhost:5000/api/cached?keyword=news"

# Clear cache
curl -X POST "http://localhost:5000/api/cache/clear"
```

## 🎨 Customization

### Change Colors
Edit `/client/src/App.css` and `/client/src/styles/*` files

### Add More Categories
Edit `/server/controllers/articleController.js` - CATEGORIES array

### Change Cache Expiry
Update `CACHE_EXPIRY` in `.env` (in milliseconds, default 3600000 = 1 hour)

## 📱 Using on Different Device

Replace `localhost` with your machine IP:

```bash
# Find your IP (macOS/Linux)
ifconfig | grep "inet " | grep -v 127.0.0.1

# Update Frontend API URL in .env or newsService.js
REACT_APP_API_URL=http://YOUR_IP:5001/api
```

## 🚀 Ready to Deploy?

See README.md for deployment instructions to Heroku, Vercel, and Netlify.
