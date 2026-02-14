import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import LandingPage from './pages/LandingPage';
import NewsPage from './pages/NewsPage';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="app-header">
          <div className="header-content">
            <h1>📰 News Aggregator</h1>
            <p>Your personalized news feed with advanced filtering</p>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/news" element={<NewsPage />} />
        </Routes>

        <footer className="app-footer">
          <p>Powered by NewsData.io | Built with React, Node.js & MongoDB</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
