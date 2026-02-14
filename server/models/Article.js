const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
  source: {
    id: String,
    name: String
  },
  author: String,
  title: {
    type: String,
    required: true
  },
  description: String,
  url: {
    type: String,
    required: true,
    unique: true
  },
  urlToImage: String,
  publishedAt: {
    type: Date,
    required: true
  },
  content: String,
  keyword: String,
  category: String,
  cachedAt: {
    type: Date,
    default: Date.now,
    index: { expires: 3600 } // Auto-delete after 1 hour
  }
});

module.exports = mongoose.model('Article', articleSchema);
