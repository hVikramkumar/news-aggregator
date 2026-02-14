# Architecture & Design

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Client (React)                        │
│                                                               │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐        │
│  │ SearchFilter │ │ArticleList   │ │ArticleCard   │        │
│  └──────────────┘ └──────────────┘ └──────────────┘        │
│         ↓               ↓                  ↓                 │
│  ┌────────────────────────────────────────────────┐         │
│  │         newsService.js (API Layer)             │         │
│  └────────────────────────────────────────────────┘         │
└─────────────────────────────────────────────────────────────┘
                           ↓ (HTTP)
                      CORS Proxy
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                   Backend (Node.js)                          │
│                                                               │
│  ┌─────────────────────────────────────────────────┐        │
│  │            Express Server (server.js)           │        │
│  ├─────────────────────────────────────────────────┤        │
│  │ ┌──────────────────────────────────────────┐   │        │
│  │ │  Routes (/api/articles, /api/categories) │   │        │
│  │ └──────────────────────────────────────────┘   │        │
│  │ ┌──────────────────────────────────────────┐   │        │
│  │ │     Controllers (articleController)      │   │        │
│  │ └──────────────────────────────────────────┘   │        │
│  └─────────────────────────────────────────────────┘        │
│           ↓                              ↓                  │
│  ┌─────────────────────┐     ┌──────────────────────┐      │
│  │  NewsAPI Client     │     │  MongoDB Driver      │      │
│  │  (axios)            │     │  (mongoose)          │      │
│  └─────────────────────┘     └──────────────────────┘      │
└─────────────────────────────────────────────────────────────┘
           ↓                              ↓
    ┌──────────────┐          ┌──────────────────┐
    │  NewsAPI     │          │  MongoDB         │
    │  External    │          │  Database        │
    └──────────────┘          └──────────────────┘
```

## 📦 Project Structure Details

### Frontend Components Structure

```
ArticleList
├── ArticleCard (multiple)
│   ├── Image
│   ├── Source Badge
│   ├── Title (link)
│   ├── Description
│   ├── Author
│   └── Read More link

SearchFilter
├── Keyword Input
├── Category Dropdown
└── Action Buttons
    ├── Search
    ├── Reset
    └── Clear Cache

App (Container)
├── Header
├── SearchFilter
├── ArticleList
├── Loading State
├── Error State
└── Footer
```

### Backend API Flow

```
Request: GET /api/articles?keyword=tech&category=technology

↓

Check if cached result exists (keyword + category in SearchCache)
├─ YES → Return cached data (fast path)
│   └─ Response: {"cached": true, "articles": [...]}
│
└─ NO → Fetch from NewsAPI (slow path)
    ├─ Build query parameters
    ├─ Call NewsAPI.org
    ├─ Parse response
    ├─ Save to MongoDB (Article collection)
    ├─ Save cache entry (SearchCache collection)
    └─ Response: {"cached": false, "articles": [...]}
```

## 🗄️ Data Models

### Article Model
```javascript
{
  _id: ObjectId,
  source: {
    id: String,
    name: String
  },
  author: String,
  title: String (unique via url),
  description: String,
  url: String (unique index),
  urlToImage: String,
  publishedAt: Date (indexed),
  content: String,
  keyword: String (indexed),
  category: String (indexed),
  cachedAt: Date (TTL index: 1 hour)
}
```

### SearchCache Model
```javascript
{
  _id: ObjectId,
  keyword: String (compound index),
  category: String (compound index),
  results: Array of Articles,
  totalResults: Number,
  createdAt: Date (TTL index: 1 hour)
}
```

## 🔄 Data Flow

### Sequence 1: First Request (No Cache)

```
User Input
    ↓
React Component (SearchFilter)
    ↓
newsService.getArticles()
    ↓
axios.get('/api/articles?keyword=...')
    ↓
Express Route Handler
    ↓
articleController.getArticles()
    ↓
SearchCache.findOne() → NOT FOUND
    ↓
fetchFromNewsAPI() → HTTP call to newsapi.org
    ↓
Parse Response
    ↓
Article.findOneAndUpdate() × N (save each article)
SearchCache.findOneAndUpdate() (save cache entry)
    ↓
Return Response {cached: false, articles: [...]}
    ↓
React Updates State
    ↓
ArticleList Component Renders
```

### Sequence 2: Cached Request (Fast Path)

```
User Input (same filters)
    ↓
React Component
    ↓
newsService.getArticles()
    ↓
axios.get('/api/articles?keyword=...')
    ↓
Express Route Handler
    ↓
articleController.getArticles()
    ↓
SearchCache.findOne() → FOUND (within 1 hour)
    ↓
Return Cached Response {cached: true, articles: [...]}
    ↓
NO API CALL TO NewsAPI (saves quota and time!)
    ↓
React Updates State
    ↓
ArticleList Component Renders
```

## 🔌 External API Integration

### NewsAPI Integration

**Endpoints Used:**
- `/v2/top-headlines` - When category is specified
- `/v2/everything` - When keyword search is needed

**Query Parameters:**
```javascript
{
  q: 'search term',           // keyword
  category: 'technology',     // category
  apiKey: 'your_key',         // authentication
  page: 1,                    // pagination
  pageSize: 20,               // results per page
  sortBy: 'publishedAt'       // sort order
}
```

**Response Structure:**
```json
{
  "status": "ok",
  "totalResults": 1234,
  "articles": [
    {
      "source": {"id": null, "name": "BBC News"},
      "author": "Author Name",
      "title": "Article Title",
      "description": "Description text",
      "url": "https://...",
      "urlToImage": "https://...",
      "publishedAt": "2024-02-14T10:30:00Z",
      "content": "Full article content..."
    }
  ]
}
```

## 💾 Caching Strategy

### TTL (Time-To-Live) Implementation

**MongoDB TTL Indexes:**
```javascript
// Auto-delete after 1 hour
cachedAt: {
  type: Date,
  index: { expires: 3600 }
}
```

**Cache Key:** `keyword + category` (compound unique index)

**Benefits:**
- Reduced API calls
- Faster response times
- Automatic cleanup
- Saves API quota

### Cache Invalidation

**Manual:**
- POST `/api/cache/clear` endpoint
- Clears all Article and SearchCache documents

**Automatic:**
- 1-hour TTL expires old entries
- Configurable via `CACHE_EXPIRY` env variable

## 🔐 Security Considerations

### Environment Variables
- Store sensitive data (API keys, DB credentials) in `.env`
- Never commit `.env` to version control
- Different `.env` for development vs production

### CORS Configuration
```javascript
const cors = require('cors');
app.use(cors()); // In production, specify allowed origins
```

### Input Validation
- Validate keyword length
- Validate category against whitelist
- Sanitize user inputs

### Rate Limiting (Future)
```javascript
const rateLimit = require('express-rate-limit');
app.use(limiter); // Limit requests per IP
```

## ⚡ Performance Optimization

### Frontend
- **Code Splitting:** Load components on demand
- **Lazy Loading:** Load images as they become visible
- **Debouncing:** Reduce search requests while typing

### Backend
- **Caching:** MongoDB TTL-based caching
- **Indexing:** Database indexes on frequently queried fields
- **Connection Pooling:** Reuse database connections

### Database
- **Indexes:**
  ```javascript
  articleSchema.index({ keyword: 1 });
  articleSchema.index({ category: 1 });
  articleSchema.index({ url: 1 }, { unique: true });
  ```

## 🧪 Testing Strategy

### Unit Tests
- Component rendering
- API service functions
- Data validation

### Integration Tests
- Full request/response cycle
- Database operations
- Cache behavior

### E2E Tests
- User workflows
- Search functionality
- Filter operations

## 📊 Monitoring & Logging

### Backend Logs
- Request/response logging
- API call tracking
- Database operations
- Error tracking

### Frontend Logs
- Component lifecycle
- API calls
- User interactions
- Error boundaries

## 🚀 Scalability Considerations

### Database
- MongoDB auto-sharding for large datasets
- Read replicas for load distribution
- Archive old articles to reduce database size

### API Rate Limiting
- Upgrade to higher NewsAPI tier
- Implement request queuing
- Cache longer for less frequent queries

### Frontend Optimization
- CDN for static assets
- Compression of responses
- Progressive loading

## 🔄 Future Architecture Improvements

1. **Microservices:** Split into separate services
2. **Message Queue:** Redis for job processing
3. **Search Engine:** Elasticsearch for advanced search
4. **Real-time Updates:** WebSockets for live feeds
5. **Machine Learning:** Article recommendations
