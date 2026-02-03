// Main App Component - handles routing with all pages
// Complete routing setup for the Community Forum

import React from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from './store/themeSlice';
import FeedPage from './pages/FeedPage';
import PostDetailPage from './pages/PostDetailPage';
import NewPostForm from './pages/NewPostForm';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.currentUser);
  const themeMode = useSelector((state) => state.theme.mode);

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  return (
    <div className={`app ${themeMode}`}>
      <header className="app-header">
        <nav className="app-nav">
          <Link to="/feed" className="nav-logo">
            🏛️ Community Forum
          </Link>
          <div className="nav-actions">
            <Link to="/new" className="new-post-link">
              ✏️ New Post
            </Link>
            <button 
              className="theme-toggle"
              onClick={handleThemeToggle}
              title={`Switch to ${themeMode === 'light' ? 'dark' : 'light'} mode`}
            >
              {themeMode === 'light' ? '🌙' : '☀️'}
            </button>
            <div className="user-info">
              {currentUser?.avatar} {currentUser?.name}
            </div>
          </div>
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Navigate to="/feed" replace />} />
          <Route path="/feed" element={<FeedPage />} />
          <Route path="/posts/:id" element={<PostDetailPage />} />
          <Route path="/new" element={<NewPostForm />} />
          <Route 
            path="*" 
            element={
              <div className="not-found">
                <h2>404 - Page Not Found</h2>
                <Link to="/feed">Back to Feed</Link>
              </div>
            } 
          />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>Community Forum 2026</p>
      </footer>
    </div>
  );
}

export default App;
