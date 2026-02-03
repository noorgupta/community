// Post Detail Page - shows full post with comments
// Uses React Query and lazy loading for comments

import React, { Suspense, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getPostById, likePost } from '../services/api';
import './PostDetailPage.css';

// Lazy load the Comments component for better performance
const Comments = React.lazy(() => import('../components/Comments'));

const PostDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isLiked, setIsLiked] = useState(false);

  // Fetch single post
  const {
    data: post,
    isLoading,
    error
  } = useQuery({
    queryKey: ['post', id],
    queryFn: () => getPostById(id),
  });

  // Like post mutation
  const likeMutation = useMutation({
    mutationFn: () => likePost(id),
    onSuccess: () => {
      // Optimistically update the UI
      setIsLiked(!isLiked);
      
      // Invalidate related queries
      queryClient.invalidateQueries(['post', id]);
      queryClient.invalidateQueries(['posts']);
    },
    onError: () => {
      // Revert optimistic update on error
      setIsLiked(!isLiked);
    }
  });

  // Handle like button click
  const handleLike = () => {
    setIsLiked(!isLiked);
    likeMutation.mutate();
  };

  // Format time helper
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="post-detail-container">
        <div className="loading">Loading post...</div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="post-detail-container">
        <div className="error">
          <p>Error loading post: {error.message}</p>
          <button onClick={() => navigate('/feed')}>Back to Feed</button>
        </div>
      </div>
    );
  }

  // Post not found
  if (!post) {
    return (
      <div className="post-detail-container">
        <div className="not-found">
          <p>Post not found</p>
          <Link to="/feed">Back to Feed</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="post-detail-container">
      {/* Navigation */}
      <nav className="post-nav">
        <Link to="/feed" className="back-link">
          ← Back to Feed
        </Link>
      </nav>

      {/* Post Content */}
      <article className="post-detail">
        <header className="post-header">
          <h1 className="post-title">{post.title}</h1>
          <div className="post-meta">
            <span className="post-author">By {post.author}</span>
            <span className="post-time">{formatTime(post.createdAt)}</span>
          </div>
        </header>

        <div className="post-content">
          <p>{post.content}</p>
        </div>

        {/* Action buttons */}
        <div className="post-actions">
          <button 
            className={`like-btn ${isLiked || post.isLikedByUser ? 'liked' : ''}`}
            onClick={handleLike}
            disabled={likeMutation.isLoading}
          >
            {likeMutation.isLoading ? '...' : '❤️'} 
            {post.likesCount || 0} 
            {(post.likesCount || 0) === 1 ? ' Like' : ' Likes'}
          </button>
          
          <button className="reply-btn">
            💬 Reply
          </button>
        </div>
      </article>

      {/* Comments Section - Lazy loaded */}
      <section className="comments-section">
        <h2>Comments</h2>
        <Suspense fallback={<div className="loading-comments">Loading comments...</div>}>
          <Comments postId={id} />
        </Suspense>
      </section>
    </div>
  );
};

export default PostDetailPage;