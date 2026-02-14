import React, { useState, useEffect } from 'react';
import './App.css';
import SearchFilter from './components/SearchFilter';
import ArticleList from './components/ArticleList';
import { newsService } from './services/newsService';

function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [cached, setCached] = useState(false);
  const [totalResults, setTotalResults] = useState(0);

  // Load initial articles on mount
  useEffect(() => {
    loadInitialArticles();
  }, []);

  const loadInitialArticles = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await newsService.getArticles('', '', 1);
      setArticles(response.articles);
      setTotalResults(response.totalResults);
      setCached(response.cached);
    } catch (err) {
      setError('Failed to load articles. Please check if the backend is running and your API key is set.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = async (keyword, category) => {
    try {
      setLoading(true);
      setError('');
      const response = await newsService.getArticles(keyword, category, 1);
      setArticles(response.articles);
      setTotalResults(response.totalResults);
      setCached(response.cached);
    } catch (err) {
      setError('Failed to fetch articles. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClearCache = async () => {
    if (window.confirm('Are you sure you want to clear the cache?')) {
      try {
        await newsService.clearCache();
        alert('Cache cleared successfully!');
        loadInitialArticles();
      } catch (err) {
        alert('Failed to clear cache');
        console.error(err);
      }
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1>📰 News Aggregator</h1>
          <p>Your personalized news feed with advanced filtering</p>
        </div>
      </header>

      <main className="app-main">
        <SearchFilter onFilter={handleFilter} onClearCache={handleClearCache} />
        
        <div className="results-info">
          {totalResults > 0 && (
            <p>Found {totalResults} articles {cached ? '(cached)' : ''}</p>
          )}
        </div>

        <ArticleList 
          articles={articles} 
          loading={loading} 
          error={error}
          cached={cached}
        />
      </main>

      <footer className="app-footer">
        <p>Powered by NewsAPI | Built with React, Node.js & MongoDB</p>
      </footer>
    </div>
  );
}

export default App;
