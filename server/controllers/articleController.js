const axios = require('axios');
const Article = require('../models/Article');
const SearchCache = require('../models/SearchCache');

const NEWSDATA_API_KEY = process.env.NEWSDATA_API_KEY;
const NEWSDATA_BASE_URL = process.env.NEWSDATA_BASE_URL || 'https://newsdata.io/api/1/news';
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

// Fetch articles from NewsData.io API (Indian News)
const fetchFromNewsDataAPI = async (query, category, page = 1, fromDate = null) => {
  try {
    const params = {
      apikey: NEWSDATA_API_KEY,
      country: 'in', // India
      language: 'en',
      size: 20,
      page: page
    };

    // Add search query
    if (query) {
      params.q = query;
    }

    // Add category filter
    if (category && CATEGORIES.includes(category)) {
      params.category = category;
    }

    // Add date filter (NewsData.io format: YYYY-MM-DD)
    if (fromDate) {
      params.from_date = fromDate;
      params.to_date = fromDate;
    }

    const response = await axios.get(NEWSDATA_BASE_URL, { params });

    // Transform NewsData.io response to match our article structure
    const articles = (response.data.results || []).map(item => ({
      source: { name: item.source_id || 'Indian News' },
      author: item.creator ? item.creator[0] : 'Unknown',
      title: item.title,
      description: item.description || item.content || '',
      url: item.link,
      urlToImage: item.image_url || '',
      publishedAt: item.pubDate,
      content: item.content || item.description || ''
    }));

    return {
      articles: articles,
      totalResults: response.data.totalResults || articles.length
    };
  } catch (error) {
    console.error('NewsData.io API error:', error.message);
    throw new Error('Failed to fetch articles from NewsData.io');
  }
};

// Get articles with caching
exports.getArticles = async (req, res) => {
  try {
    const { keyword = '', category = '', fromDate = null, page = 1 } = req.query;

    // Try to get from cache first (but skip if date filter is applied)
    if ((keyword || category) && !fromDate) {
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

    // Fetch from API with date filter
    const { articles, totalResults } = await fetchFromNewsDataAPI(keyword, category, page, fromDate);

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
