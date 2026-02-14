import React from 'react';
import '../styles/ArticleCard.css';

const ArticleCard = ({ article }) => {
  return (
    <div className="article-card">
      {article.urlToImage && (
        <div className="article-image">
          <img src={article.urlToImage} alt={article.title} />
        </div>
      )}
      <div className="article-content">
        <div className="article-source">
          {article.source?.name && (
            <span className="source-name">{article.source.name}</span>
          )}
          {article.publishedAt && (
            <span className="publish-date">
              {new Date(article.publishedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              })}
            </span>
          )}
        </div>
        <h3 className="article-title">
          <a href={article.url} target="_blank" rel="noopener noreferrer">
            {article.title}
          </a>
        </h3>
        {article.description && (
          <p className="article-description">{article.description}</p>
        )}
        {article.author && (
          <p className="article-author">By {article.author}</p>
        )}
        <a href={article.url} target="_blank" rel="noopener noreferrer" className="read-more">
          Read More →
        </a>
      </div>
    </div>
  );
};

export default ArticleCard;
