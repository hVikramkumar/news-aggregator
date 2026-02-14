# 📰 News Aggregator - Complete Setup & Features Guide

## ✨ Project Overview

This is a **full-stack news aggregation application** that fetches articles from multiple sources and allows users to filter them by keywords and categories with intelligent caching for optimal performance.

### Key Capabilities
✅ Real-time news fetching from NewsAPI  
✅ Advanced filtering (keyword + category)  
✅ Smart MongoDB caching (1-hour TTL)  
✅ Responsive modern UI  
✅ Production-ready backend  
✅ Deployed with Docker support  

---

## 📁 What's Included

### 📂 `/server` - Backend (Node.js + Express)
- Express API with 4 main endpoints
- MongoDB integration with Mongoose
- NewsAPI integration with Axios
- Intelligent caching system
- Error handling & validation
- Environment configuration

### 📂 `/client` - Frontend (React)
- Modern React components
- Beautiful responsive UI
- Real-time search and filtering
- Loading & error states
- Mobile-optimized design

### 📄 Documentation
- `README.md` - Project overview
- `QUICKSTART.md` - 5-minute setup guide
- `API.md` - Complete API reference
- `DEPLOYMENT.md` - Deployment instructions
- `ARCHITECTURE.md` - System design & flow
- `CONTRIBUTING.md` - Contribution guidelines

---

## 🚀 Quick Start

### Prerequisites
- Node.js v14+
- MongoDB (local or MongoDB Atlas)
- NewsAPI key (free from https://newsapi.org)

### 3-Step Setup

**1. Backend Setup**
```bash
cd server
npm install
cp .env.example .env
# Edit .env and add your NewsAPI key
npm run dev
```

**2. Frontend Setup (new terminal)**
```bash
cd client
npm install
npm start
```

**3. Access App**
Open `http://localhost:3000` in your browser

---

## 💡 Features Explained

### 🔍 Search & Filter
- **Keyword Search**: Find articles by any term
- **Category Filter**: Browse by 7 predefined categories
- **Combined Filtering**: Use both simultaneously

### 💾 Smart Caching
- **Auto-caching**: Results stored for 1 hour
- **Faster Responses**: Cached queries return instantly
- **Smart Expiry**: Old data automatically removed
- **Manual Clear**: Delete cache on demand

### 📰 Article Display
- Headline & description
- Source & publication date
- Featured image
- Author information
- Direct read link

### 📱 Responsive Design
- Works on desktop, tablet, mobile
- Touch-friendly interface
- Optimized for all screen sizes

---

## 🔌 API Endpoints

### Available Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/articles` | Fetch articles with filters |
| GET | `/api/categories` | Get available categories |
| GET | `/api/cached` | Get cached articles |
| POST | `/api/cache/clear` | Clear all cache |

### Example Requests

```bash
# Basic search
curl "http://localhost:5000/api/articles?keyword=technology"

# Filter by category
curl "http://localhost:5000/api/articles?category=business"

# Combined filters
curl "http://localhost:5000/api/articles?keyword=AI&category=technology"

# Get categories
curl "http://localhost:5000/api/categories"

# Clear cache
curl -X POST "http://localhost:5000/api/cache/clear"
```

See `API.md` for complete documentation.

---

## 📊 Architecture Overview

```
Frontend (React)
    ↓ HTTP Request
Backend (Express)
    ├─ Check Cache (MongoDB)
    │  ├─ YES → Return cached data
    │  └─ NO → Fetch from NewsAPI
    ├─ Save results to MongoDB
    ├─ Return response
    ↓
Database (MongoDB)
    ├─ Article collection (TTL: 1 hour)
    ├─ SearchCache collection (TTL: 1 hour)
```

See `ARCHITECTURE.md` for detailed system design.

---

## 🗄️ Database

### Collections

**Articles**
- Stores all fetched articles
- Indexed by keyword, category, URL
- Auto-expires after 1 hour

**SearchCache**
- Stores search queries and results
- Compound index: keyword + category
- Auto-expires after 1 hour

### Sample Data

Seed database with sample data:
```bash
cd server
npm run seed
```

---

## 🛠️ Development

### Project Structure
```
news-aggregator/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API services
│   │   └── styles/        # CSS files
│   └── package.json
│
└── server/                 # Node.js Backend
    ├── models/            # MongoDB schemas
    ├── controllers/       # API logic
    ├── routes/            # API endpoints
    ├── config/            # Configuration
    └── package.json
```

### Installing Dependencies

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd client
npm install
```

### Running in Development

**Backend (with auto-reload):**
```bash
cd server
npm run dev
```

**Frontend:**
```bash
cd client
npm start
```

---

## 📦 Environment Variables

### Backend (.env)

```
# Database
MONGODB_URI=mongodb://localhost:27017/news-aggregator

# Server
PORT=5000
NODE_ENV=development

# NewsAPI
NEWSAPI_KEY=your_api_key_here
NEWSAPI_BASE_URL=https://newsapi.org/v2

# Cache
CACHE_EXPIRY=3600000
```

### Frontend (.env)

```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 🚀 Deployment

### Quick Deploy (Heroku Backend + Vercel Frontend)

**Backend to Heroku:**
```bash
cd server
heroku create your-app-name
heroku config:set NEWSAPI_KEY=your_key
heroku config:set MONGODB_URI=your_mongodb_uri
git push heroku master
```

**Frontend to Vercel:**
```bash
cd client
vercel
```

See `DEPLOYMENT.md` for complete deployment guides for:
- Heroku, Railway, Render
- Vercel, Netlify, GitHub Pages
- MongoDB Atlas setup

---

## 🔑 Getting NewsAPI Key

1. Visit https://newsapi.org
2. Sign up (free tier available)
3. Copy your API key
4. Add to `.env`: `NEWSAPI_KEY=your_key`

**Free Tier Includes:**
- 100 requests/day
- 20+ news sources
- 7 categories
- Full article content

---

## 🧪 Testing

### Test Backend API

```bash
# Health check
curl http://localhost:5000/health

# Fetch articles
curl "http://localhost:5000/api/articles"

# Search
curl "http://localhost:5000/api/articles?keyword=tech"

# Get categories
curl "http://localhost:5000/api/categories"
```

### Test Frontend

1. Open http://localhost:3000
2. Try searching for articles
3. Test category filtering
4. Check cache indicator
5. Test on mobile (DevTools)

---

## 📝 Git Repository

### Initialize Repository

```bash
cd news-aggregator

# Already initialized, but for reference:
git init
git add .
git commit -m "Initial commit: Full-stack news aggregator"
```

### Push to GitHub

```bash
git remote add origin https://github.com/yourusername/news-aggregator.git
git branch -M main
git push -u origin main
```

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Backend not starting | Check MongoDB is running, port 5001 is free |
| No articles showing | Verify NewsAPI key is valid and has quota |
| CORS errors | Ensure backend on 5001, frontend on 3000 |
| Database connection failed | Check MongoDB URI and IP whitelist |
| Slow responses | Check if results are cached |

See full troubleshooting in respective documentation files.

---

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Manual](https://docs.mongodb.com)
- [NewsAPI Docs](https://newsapi.org/docs)
- [Axios Guide](https://axios-http.com)

---

## 🤝 Contributing

We welcome contributions! See `CONTRIBUTING.md` for:
- Code style guidelines
- Pull request process
- Issue templates
- Development setup

---

## 📄 License

MIT License - See LICENSE file

---

## 🎯 Next Steps

1. ✅ Clone/Download the project
2. ✅ Set up .env with NewsAPI key
3. ✅ Run `npm install` in both directories
4. ✅ Start backend: `npm run dev` (server folder)
5. ✅ Start frontend: `npm start` (client folder)
6. ✅ Open http://localhost:3000
7. ✅ Search for articles!

---

## 💬 Support

- Check `README.md` for overview
- Check `QUICKSTART.md` for setup help
- Check `API.md` for API questions
- Check `DEPLOYMENT.md` for deployment help
- Open an issue on GitHub

---

## 🎉 You're All Set!

Your news aggregator is ready to use. Happy reading! 📰

For questions or issues, refer to the comprehensive documentation in this project.
