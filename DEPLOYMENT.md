# Deployment Guide

Complete guide for deploying the News Aggregator application to production.

## 🚀 Backend Deployment Options

### Option 1: Heroku

**Prerequisites:**
- Heroku account (free tier available)
- Heroku CLI installed

**Steps:**

1. Create Heroku app:
```bash
cd server
heroku create your-news-aggregator-api
```

2. Add MongoDB (Atlas or Heroku add-on):
```bash
# Using MongoDB Atlas
heroku config:set MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/news-aggregator

# Or get free add-on
heroku addons:create mongolab:sandbox
```

3. Set environment variables:
```bash
heroku config:set NEWSAPI_KEY=your_api_key_here
heroku config:set NODE_ENV=production
```

4. Deploy:
```bash
git push heroku master
```

5. Check logs:
```bash
heroku logs --tail
```

**Your API will be available at:** `https://your-news-aggregator-api.herokuapp.com`

### Option 2: Railway

**Prerequisites:**
- Railway account
- Railway CLI (optional)

**Steps:**

1. Connect GitHub repository
2. Select server folder
3. Add MongoDB plugin
4. Set environment variables in Railway dashboard
5. Deploy automatically on push

**Deployed backend URL:** Provided by Railway

### Option 3: Render

**Steps:**

1. Go to https://render.com
2. Create new Web Service
3. Connect GitHub repository
4. Configure:
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Add environment variables
6. Deploy

## 🎨 Frontend Deployment Options

### Option 1: Vercel (Recommended for React)

**Prerequisites:**
- Vercel account (free tier)

**Steps:**

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
cd client
vercel
```

3. Configure:
   - Select project directory: `./`
   - Accept defaults for build settings
   - Override start command: `npm start`

4. Add environment variables in Vercel dashboard:
```
REACT_APP_API_URL=https://your-backend-url.com/api
```

**Your app will be available at:** `https://your-app.vercel.app`

### Option 2: Netlify

**Steps:**

1. Build the React app:
```bash
cd client
npm run build
```

2. Connect GitHub to Netlify or:
   - Drag and drop the `build` folder to Netlify

3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `build`

4. Add environment variables:
```
REACT_APP_API_URL=https://your-backend-url.com/api
```

### Option 3: GitHub Pages

1. Build the app:
```bash
cd client
npm run build
```

2. Add to package.json:
```json
"homepage": "https://yourusername.github.io/news-aggregator"
```

3. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

4. Add deploy scripts:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d build"
```

5. Deploy:
```bash
npm run deploy
```

## 🗄️ Database Setup

### MongoDB Atlas (Recommended)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Create database user
5. Whitelist IP (or allow all: 0.0.0.0/0)
6. Copy connection string

**Connection String Format:**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/news-aggregator?retryWrites=true&w=majority
```

### Local MongoDB

For testing before deployment:
```bash
# macOS with Homebrew
brew install mongodb-community
brew services start mongodb-community

# Linux
sudo apt-get install mongodb
sudo systemctl start mongod

# Docker
docker run -d -p 27017:27017 --name mongodb mongo
```

## 🔐 Environment Variables Checklist

### Backend (.env on production)
- [ ] `MONGODB_URI` - Database connection string
- [ ] `PORT` - 5000 (or as per hosting)
- [ ] `NODE_ENV` - production
- [ ] `NEWSAPI_KEY` - Your NewsAPI key
- [ ] `NEWSAPI_BASE_URL` - https://newsapi.org/v2
- [ ] `CACHE_EXPIRY` - 3600000 (1 hour)

### Frontend (.env on production)
- [ ] `REACT_APP_API_URL` - Your backend API URL

## 📊 Monitoring & Logs

### Heroku
```bash
heroku logs --tail --app your-app-name
```

### Vercel
- Check deployment logs at vercel.com dashboard

### Netlify
- Check build logs at netlify.com dashboard

## 🧪 Testing Production URLs

```bash
# Test backend
curl https://your-api.herokuapp.com/health

# Test articles endpoint
curl "https://your-api.herokuapp.com/api/articles?keyword=news"

# Test frontend
Open https://your-app.vercel.app in browser
```

## 🔄 CI/CD Setup (GitHub Actions)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [master, main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.13.15
        with:
          heroku_api_key: ${{secrets.HEROKU_API_KEY}}
          heroku_app_name: ${{secrets.HEROKU_APP_NAME}}
          heroku_email: ${{secrets.HEROKU_EMAIL}}
          appdir: server

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          working-directory: client
```

## 📈 Performance Optimization

### Backend
1. Enable gzip compression
2. Implement rate limiting
3. Use clustering for Node.js
4. Implement API request validation

### Frontend
1. Code splitting with React.lazy()
2. Image optimization
3. CSS minification
4. Lazy load components

### Database
1. Create indexes on frequently queried fields
2. Implement TTL for cache expiration
3. Monitor database size
4. Archive old articles periodically

## 🛡️ Security Checklist

- [ ] Never commit `.env` files with real keys
- [ ] Use HTTPS for all connections
- [ ] Implement CORS properly for your domains
- [ ] Add rate limiting to API endpoints
- [ ] Validate and sanitize all inputs
- [ ] Keep dependencies updated
- [ ] Use strong MongoDB passwords
- [ ] Enable MongoDB IP whitelist
- [ ] Monitor API usage and implement quota limits

## 🐛 Troubleshooting Deployments

| Issue | Solution |
|-------|----------|
| Backend can't connect to DB | Check MongoDB URI and IP whitelist |
| Frontend shows blank page | Check API URL in .env and CORS settings |
| Slow API responses | Check database indexes and cache settings |
| High API usage | Increase cache expiry or implement request throttling |
| 404 on endpoints | Verify API routes and backend URL |

## 📞 Support & Resources

- [Heroku Docs](https://devcenter.heroku.com)
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
- [MongoDB Atlas](https://docs.atlas.mongodb.com)
- [Express Deployment](https://expressjs.com/en/advanced/best-practice-performance.html)
- [React Deployment](https://create-react-app.dev/docs/deployment/)

## 💡 Cost Estimation

### Heroku
- Free tier: Limited
- Hobby tier: $7/month
- Standard tier: $25+/month

### Vercel
- Free tier: Generous limits
- Pro: $20/month

### MongoDB Atlas
- Free tier: 512MB storage
- M0 tier: Always free for 3 clusters
- Paid tiers: $57+/month

### Total Minimum: $0 (all free tiers)
