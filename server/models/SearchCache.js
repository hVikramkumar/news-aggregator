const mongoose = require('mongoose');

const searchCacheSchema = new mongoose.Schema({
  keyword: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: false
  },
  results: {
    type: Array,
    required: true
  },
  totalResults: Number,
  createdAt: {
    type: Date,
    default: Date.now,
    index: { expires: 3600 } // Auto-delete after 1 hour
  }
});

// Create compound unique index for keyword and category
searchCacheSchema.index({ keyword: 1, category: 1 }, { unique: true });

module.exports = mongoose.model('SearchCache', searchCacheSchema);
