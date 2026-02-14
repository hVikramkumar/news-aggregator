const axios = require('axios');
const Article = require('../models/Article');
const SearchCache = require('../models/SearchCache');

const NEWSAPI_KEY = process.env.NEWSAPI_KEY;
const NEWSAPI_BASE_URL = process.env.NEWSAPI_BASE_URL || 'https://newsapi.org/v2';
const CACHE_EXPIRY = parseInt(process.env.CACHE_EXPIRY || '3600000'); // 1 hour default

const CATEGORIES = [
  'business',
  'entertainment',
  'general',
  'health',
  'science',
  'sports',
  'technology'
];

// Fetch articles from NewsAPI
const fetchFromNewsAPI = async (query, category, page = 1) => {
  try {
    let url = `${NEWSAPI_BASE_URL}/everything`;
    const params = {
      q: query || 'news',
      apiKey: NEWSAPI_KEY,
      page: page,
      pageSize: 20,
      sortBy: 'publishedAt'
    };

    if (category && CATEGORIES.includes(category)) {
      url = `${NEWSAPI_BASE_URL}/top-headlines`;
      params.category = category;
      if (query) params.q = query;
    }

    const response = await axios.get(url, { params });
    return {
      articles: response.data.articles || [],
      totalResults: response.data.totalResults || 0
    };
  } catch (error) {
    console.error('NewsAPI error:', error.message);
    throw new Error('Failed to fetch articles from NewsAPI');
  }
};

// Get articles with caching
exports.getArticles = async (req, res) => {
  try {
    const { keyword = '', category = '', page = 1 } = req.query;

    // Try to get from cache first
    if (keyword || category) {
      const cachedResult = await SearchCache.findOne({
        keyword: keyword,
        category: category || null
      });

      if (cachedResult && Date.now() - new Date(cachedResult.createdAt).getTime() < CACHE_EXPIRY) {
        console.log('Returning cached results');
        return res.json({
          success: true,
          articles: cachedResult.results,
          totalResults: cachedResult.totalResults,
          cached: true
        });
      }
    }

    // Fetch from API
    const { articles, totalResults } = await fetchFromNewsAPI(keyword, category, page);

    // Save to cache if keyword or category is provided
    if (keyword || category) {
      await SearchCache.findOneAndUpdate(
        { keyword: keyword, category: category || null },
        {
          keyword: keyword,
          category: category || null,
          results: articles,
          totalResults: totalResults
        },
        { upsert: true, new: true }
      );
    }

    // Also save individual articles
    for (const article of articles) {
      await Article.findOneAndUpdate(
        { url: article.url },
        {
          ...article,
          keyword: keyword,
          category: category,
          cachedAt: new Date()
        },
        { upsert: true, new: true }
      );
    }

    res.json({
      success: true,
      articles: articles,
      totalResults: totalResults,
      cached: false
    });
  } catch (error) {
    console.error('Error fetching articles:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get categories
exports.getCategories = (req, res) => {
  res.json({
    success: true,
    categories: CATEGORIES
  });
};

// Get cached articles from database
exports.getCachedArticles = async (req, res) => {
  try {
    const { keyword = '', category = '' } = req.query;
    let query = {};

    if (keyword) query.keyword = keyword;
    if (category) query.category = category;

    const articles = await Article.find(query)
      .sort({ publishedAt: -1 })
      .limit(50);

    res.json({
      success: true,
      articles: articles,
      totalResults: articles.length
    });
  } catch (error) {
    console.error('Error fetching cached articles:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Clear cache
exports.clearCache = async (req, res) => {
  try {
    await Article.deleteMany({});
    await SearchCache.deleteMany({});
    res.json({
      success: true,
      message: 'Cache cleared successfully'
    });
  } catch (error) {
    console.error('Error clearing cache:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
