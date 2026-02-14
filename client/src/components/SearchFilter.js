import React, { useState, useEffect } from 'react';
import '../styles/SearchFilter.css';
import { newsService } from '../services/newsService';

const SearchFilter = ({ onFilter, onClearCache }) => {
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const cats = await newsService.getCategories();
        setCategories(cats);
      } catch (error) {
        console.error('Error loading categories:', error);
      }
    };
    fetchCategories();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    onFilter(keyword, category, null);
    setTimeout(() => setLoading(false), 1000);
  };

  const handleReset = () => {
    setKeyword('');
    setCategory('');
    onFilter('', '', null);
  };

  return (
    <div className="search-filter">
      <form onSubmit={handleSearch} className="filter-form">
        <div className="filter-group">
          <input
            type="text"
            placeholder="Search by keyword..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="category-select"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleReset}>
            Reset
          </button>
          <button type="button" className="btn btn-danger" onClick={onClearCache}>
            Clear Cache
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchFilter;
