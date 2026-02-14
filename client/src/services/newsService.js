import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

export const newsService = {
  // Fetch articles with optional filters
  getArticles: async (keyword = '', category = '', fromDate = null, page = 1) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/articles`, {
        params: {
          keyword,
          category,
          fromDate: fromDate || undefined,
          page
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching articles:', error);
      throw error;
    }
  },

  // Get available categories
  getCategories: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/categories`);
      return response.data.categories;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  },

  // Get cached articles
  getCachedArticles: async (keyword = '', category = '') => {
    try {
      const response = await axios.get(`${API_BASE_URL}/cached`, {
        params: {
          keyword,
          category
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching cached articles:', error);
      throw error;
    }
  },

  // Clear cache
  clearCache: async () => {
    try {
      const response = await axios.post(`${API_BASE_URL}/cache/clear`);
      return response.data;
    } catch (error) {
      console.error('Error clearing cache:', error);
      throw error;
    }
  }
};
