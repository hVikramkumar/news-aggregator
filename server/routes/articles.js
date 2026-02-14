const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');

// Get articles with optional filtering
router.get('/articles', articleController.getArticles);

// Get categories
router.get('/categories', articleController.getCategories);

// Get cached articles
router.get('/cached', articleController.getCachedArticles);

// Clear cache
router.post('/cache/clear', articleController.clearCache);

module.exports = router;
