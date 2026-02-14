# News Aggregator Application

A full-stack news aggregator application built with React, Node.js, Express, and MongoDB. Fetches articles from public APIs with intelligent caching, filtering by keyword and category.

## 🚀 Features

- **API Integration**: Fetches articles from NewsAPI (https://newsapi.org)
- **Smart Filtering**: Filter articles by keyword search and category
- **Intelligent Caching**: MongoDB-based caching for performance optimization
- **Responsive Design**: Beautiful, mobile-friendly user interface
- **Real-time Updates**: Latest articles from multiple news sources
- **Category Support**: Business, Entertainment, General, Health, Science, Sports, Technology

## 📋 Project Structure

```
news-aggregator/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── ArticleCard.js
│   │   │   ├── ArticleList.js
│   │   │   └── SearchFilter.js
│   │   ├── services/      # API service layer
│   │   │   └── newsService.js
│   │   ├── styles/        # CSS files
│   │   ├── App.js
│   │   └── index.js
│   ├── public/            # Static files
│   ├── package.json
│   └── .gitignore
│
└── server/                 # Node.js/Express Backend
    ├── models/            # MongoDB schemas
    │   ├── Article.js
    │   └── SearchCache.js
    ├── controllers/       # Route controllers
    │   └── articleController.js
    ├── routes/            # API routes
    │   └── articles.js
    ├── config/            # Configuration files
    │   └── db.js
    ├── server.js          # Express server entry point
    ├── package.json
    ├── .env.example
    └── .gitignore
```

## 🛠 Technologies Used

### Frontend
- **React.js** - UI framework
- **Axios** - HTTP client for API calls
- **CSS3** - Styling and responsive design

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM

### External APIs
- **NewsAPI** - Article data source

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- NewsAPI key (free at https://newsapi.org)

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
MONGODB_URI=mongodb://localhost:27017/news-aggregator
PORT=5000
NODE_ENV=development
NEWSAPI_KEY=your_actual_newsapi_key_here
NEWSAPI_BASE_URL=https://newsapi.org/v2
CACHE_EXPIRY=3600000
```

5. Start the backend server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 🔌 API Endpoints

### Get Articles
```
GET /api/articles?keyword=&category=&page=1
```
- `keyword` (optional): Search term for articles
- `category` (optional): Filter by category
- `page` (optional): Page number for pagination

Response:
```json
{
  "success": true,
  "articles": [...],
  "totalResults": 100,
  "cached": false
}
```

### Get Categories
```
GET /api/categories
```

Response:
```json
{
  "success": true,
  "categories": ["business", "entertainment", "general", "health", "science", "sports", "technology"]
}
```

### Get Cached Articles
```
GET /api/cached?keyword=&category=
```

Response:
```json
{
  "success": true,
  "articles": [...],
  "totalResults": 50
}
```

### Clear Cache
```
POST /api/cache/clear
```

Response:
```json
{
  "success": true,
  "message": "Cache cleared successfully"
}
```

## 🎯 Key Features

### Intelligent Caching
- Articles are cached in MongoDB with automatic expiration (1 hour default)
- Search results are cached based on keyword + category combination
- Reduces API calls to NewsAPI, improving performance

### Filtering System
- **Keyword Search**: Find articles by any keyword
- **Category Filter**: Browse articles by predefined categories
- **Combined Filters**: Use both keyword and category simultaneously

### Article Display
- News source name and publication date
- Article headline, description, and author
- Featured image for each article
- Direct link to read full article

### Responsive Design
- Mobile-optimized interface
- Adaptive grid layout
- Touch-friendly buttons and inputs

## 🚀 Deployment

### Deploying Backend (Heroku Example)

1. Install Heroku CLI and login:
```bash
npm install -g heroku
heroku login
```

2. Create Heroku app:
```bash
cd server
heroku create your-app-name
```

3. Set environment variables:
```bash
heroku config:set NEWSAPI_KEY=your_key
heroku config:set MONGODB_URI=your_mongodb_uri
```

4. Deploy:
```bash
git push heroku main
```

### Deploying Frontend (Vercel/Netlify Example)

1. Build the React app:
```bash
cd client
npm run build
```

2. Using Vercel:
```bash
npm install -g vercel
vercel
```

Or upload the `build` folder to Netlify via drag-and-drop.

## 📊 Database Schema

### Article Model
```javascript
{
  source: { id, name },
  author: String,
  title: String (required, unique via url),
  description: String,
  url: String (required, unique),
  urlToImage: String,
  publishedAt: Date (required),
  content: String,
  keyword: String,
  category: String,
  cachedAt: Date (with TTL index: expires after 1 hour)
}
```

### SearchCache Model
```javascript
{
  keyword: String (required),
  category: String,
  results: Array,
  totalResults: Number,
  createdAt: Date (with TTL index: expires after 1 hour)
}
```

## 🔑 Getting NewsAPI Key

1. Visit https://newsapi.org
2. Sign up for a free account
3. Copy your API key
4. Add it to your `.env` file

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running on your local machine or connection string is correct
- Check MONGODB_URI in `.env` file

### No Articles Showing
- Verify NewsAPI key is correct and has remaining quota
- Check that backend server is running
- Look at browser console for CORS errors

### CORS Errors
- Ensure backend is running on port 5000
- Frontend should be on a different port (typically 3000)
- CORS is configured in Express server

### Cache Not Working
- Check MongoDB connection
- Verify TTL indexes are created
- Check database size limits

## 📝 Sample Queries

### Get Technology News
```
GET /api/articles?category=technology
```

### Search for COVID-19 Articles
```
GET /api/articles?keyword=COVID-19
```

### Get Entertainment News with Search
```
GET /api/articles?keyword=movie&category=entertainment
```

## 🔒 Security Notes

- Never commit `.env` files with real API keys
- Use environment variables for sensitive data
- Implement rate limiting for production
- Add authentication for admin endpoints in the future

## 📄 License

MIT License

## 👥 Contributing

Feel free to fork and submit pull requests with improvements!

## 📞 Support

For issues or questions, please open an issue in the GitHub repository.
