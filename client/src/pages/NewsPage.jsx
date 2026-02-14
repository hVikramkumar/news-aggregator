import React, { useState } from 'react';
import SearchFilter from '../components/SearchFilter';
import ArticleList from '../components/ArticleList';
import { newsService } from '../services/newsService';
import '../styles/NewsPage.css';

function NewsPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [cached, setCached] = useState(false);
  const [totalResults, setTotalResults] = useState(0);

  const handleFilter = async (keyword, category, fromDate) => {
    try {
      setLoading(true);
      setError('');
      const response = await newsService.getArticles(keyword, category, fromDate, 1);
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
      } catch (err) {
        alert('Failed to clear cache');
        console.error(err);
      }
    }
  };

  return (
    <main className="news-main">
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
  );
}

export default NewsPage;
