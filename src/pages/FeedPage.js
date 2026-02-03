// Feed Page - displays list of posts with clickable navigation
// Each post is clickable and navigates to Post Detail page

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { getAllPosts } from '../services/api';
import './FeedPage.css';

const FeedPage = () => {
  // Use React Query to fetch posts
  const { data: posts = [], isLoading, error } = useQuery({
    queryKey: ['posts'],
    queryFn: getAllPosts,
  });

  if (isLoading) {
    return (
      <div className="feed-container">
        <h2>Loading posts...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="feed-container">
        <h2>Error loading posts</h2>
        <p>Could not connect to backend: {error.message}</p>
        <p>Make sure your backend is running on http://localhost:5000</p>
      </div>
    );
  }

  return (
    <div className="feed-container">
      <div className="feed-header">
        <h2>Latest Posts</h2>
        <Link to="/new" className="new-post-btn">
          ✏️ Create New Post
        </Link>
      </div>
      
      {posts.length === 0 ? (
        <div className="no-posts">
          <p>No posts found. Start by creating your first post!</p>
          <Link to="/new">Create Post</Link>
        </div>
      ) : (
        <div className="posts-list">
          {posts.map((post) => (
            <Link 
              key={post.id} 
              to={`/posts/${post.id}`} 
              className="post-link"
            >
              <div className="post-card">
                <h3>{post.title}</h3>
                <p>{post.content.substring(0, 150)}...</p>
                <div className="post-info">
                  <span>By: {
                    // Handle both string and object author formats
                    typeof post.author === 'string' 
                      ? post.author 
                      : post.author?.displayName || post.author?.username || 'Unknown'
                  }</span>
                  <span>Date: {
                    post.createdAt 
                      ? new Date(post.createdAt).toLocaleDateString()
                      : 'Unknown date'
                  }</span>
                </div>
                <div className="post-stats">
                  <span>❤️ {post.likesCount || 0} likes</span>
                  <span>💬 {post.commentsCount || 0} comments</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default FeedPage;