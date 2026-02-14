# API Documentation

Complete API reference for News Aggregator Backend

## 🔗 Base URL

```
http://localhost:5001/api
```

## 📚 Endpoints

### 1. Get Articles

Fetch articles with optional filtering and pagination.

**Endpoint:** `GET /articles`

**Query Parameters:**
| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| keyword | string | No | '' | Search term for articles |
| category | string | No | '' | Filter by category |
| page | number | No | 1 | Page number for pagination |

**Categories Available:**
- `business`
- `entertainment`
- `general`
- `health`
- `science`
- `sports`
- `technology`

**Example Requests:**

```bash
# Get all articles
curl "http://localhost:5000/api/articles"

# Search for articles
curl "http://localhost:5000/api/articles?keyword=technology"

# Filter by category
curl "http://localhost:5000/api/articles?category=business"

# Combined search and filter
curl "http://localhost:5000/api/articles?keyword=AI&category=technology"

# Pagination
curl "http://localhost:5000/api/articles?page=2"
```

**Response:** `200 OK`

```json
{
  "success": true,
  "articles": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "source": {
        "id": null,
        "name": "Techcrunch.com"
      },
      "author": "John Doe",
      "title": "Breaking AI News",
      "description": "Latest developments in artificial intelligence",
      "url": "https://example.com/article",
      "urlToImage": "https://example.com/image.jpg",
      "publishedAt": "2024-02-14T10:30:00.000Z",
      "content": "Full article content...",
      "keyword": "AI",
      "category": "technology",
      "cachedAt": "2024-02-14T10:35:00.000Z"
    }
  ],
  "totalResults": 1542,
  "cached": false
}
```

**Error Response:** `500 Internal Server Error`

```json
{
  "success": false,
  "message": "Failed to fetch articles from NewsAPI"
}
```

---

### 2. Get Categories

Retrieve list of available news categories.

**Endpoint:** `GET /categories`

**Query Parameters:** None

**Example Request:**

```bash
curl "http://localhost:5000/api/categories"
```

**Response:** `200 OK`

```json
{
  "success": true,
  "categories": [
    "business",
    "entertainment",
    "general",
    "health",
    "science",
    "sports",
    "technology"
  ]
}
```

---

### 3. Get Cached Articles

Retrieve articles from cache without API call.

**Endpoint:** `GET /cached`

**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| keyword | string | No | Search cached articles by keyword |
| category | string | No | Filter cached articles by category |

**Example Requests:**

```bash
# Get all cached articles
curl "http://localhost:5000/api/cached"

# Get cached articles with keyword
curl "http://localhost:5000/api/cached?keyword=python"

# Get cached articles by category
curl "http://localhost:5000/api/cached?category=technology"
```

**Response:** `200 OK`

```json
{
  "success": true,
  "articles": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "source": { "id": null, "name": "Source" },
      "title": "Article Title",
      "description": "Description",
      "url": "https://example.com",
      "urlToImage": "https://example.com/image.jpg",
      "publishedAt": "2024-02-14T10:30:00.000Z",
      "keyword": "python",
      "category": "technology",
      "cachedAt": "2024-02-14T10:35:00.000Z"
    }
  ],
  "totalResults": 23
}
```

---

### 4. Clear Cache

Remove all cached articles and search results.

**Endpoint:** `POST /cache/clear`

**Request Body:** None

**Example Request:**

```bash
curl -X POST "http://localhost:5000/api/cache/clear"
```

**Response:** `200 OK`

```json
{
  "success": true,
  "message": "Cache cleared successfully"
}
```

**Error Response:** `500 Internal Server Error`

```json
{
  "success": false,
  "message": "Error message"
}
```

---

## 🔍 Advanced Query Examples

### Complex Search - Technology News about AI
```bash
curl "http://localhost:5000/api/articles?keyword=artificial%20intelligence&category=technology"
```

### With Pagination
```bash
curl "http://localhost:5000/api/articles?keyword=news&page=2"
```

### Entertainment News
```bash
curl "http://localhost:5000/api/articles?category=entertainment"
```

---

## 📊 Response Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 400 | Bad Request (invalid parameters) |
| 404 | Not Found |
| 500 | Server Error |

---

## 💾 Caching Strategy

**How Caching Works:**

1. **On First Request:**
   - API calls NewsAPI
   - Returns fresh articles
   - Saves results to MongoDB
   - Response includes `"cached": false`

2. **On Subsequent Request (within 1 hour):**
   - API returns cached results
   - No call to NewsAPI
   - Response includes `"cached": true`

3. **Cache Expiry:**
   - Automatic TTL: 1 hour (3600000ms)
   - Manual: POST `/api/cache/clear`

**Cache Key:** `keyword + category`

---

## 🔐 Headers

**Required Headers:**
```
Content-Type: application/json
```

**Optional Headers:**
```
User-Agent: Your-App-Name/1.0
```

---

## ⚠️ Rate Limiting

NewsAPI has rate limits based on your plan:
- **Free Plan:** 100 requests/day
- **Developer Plan:** 500 requests/day
- **Business Plan:** Unlimited

Caching helps reduce API calls significantly.

---

## 🆘 Common Errors

### Invalid API Key
```json
{
  "success": false,
  "message": "Failed to fetch articles from NewsAPI"
}
```
**Solution:** Verify NEWSAPI_KEY in .env file

### MongoDB Connection Error
```json
{
  "success": false,
  "message": "MongoDB connection failed"
}
```
**Solution:** Check MongoDB is running and MONGODB_URI is correct

### No Articles Found
```json
{
  "success": true,
  "articles": [],
  "totalResults": 0
}
```
**Solution:** Try different keywords or check if NewsAPI has articles for your query

---

## 📈 Performance Tips

1. **Use Categories:** More specific results
2. **Leverage Cache:** Repeat searches within 1 hour
3. **Pagination:** Load articles in batches
4. **Keyword Specificity:** More targeted searches are faster

---

## 🔗 Related Resources

- [NewsAPI Documentation](https://newsapi.org/docs)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)

---

## 📝 Changelog

### Version 1.0.0
- Initial release
- Basic article fetching
- Keyword and category filtering
- MongoDB caching
- 7 news categories support
