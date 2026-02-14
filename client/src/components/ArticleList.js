import React from 'react';
import '../styles/ArticleList.css';
import ArticleCard from './ArticleCard';

const ArticleList = ({ articles, loading, error, cached }) => {
  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading articles...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <p>Error: {error}</p>
      </div>
    );
  }

  if (!articles || articles.length === 0) {
    return (
      <div className="no-results">
        <p>No articles found. Try a different search.</p>
      </div>
    );
  }

  return (
    <div className="article-list">
      {cached && (
        <div className="cache-notice">
          📦 Results from cache (served quickly)
        </div>
      )}
      <div className="articles-grid">
        {articles.map((article, index) => (
          <ArticleCard key={article.url || index} article={article} />
        ))}
      </div>
    </div>
  );
};

export default ArticleList;
