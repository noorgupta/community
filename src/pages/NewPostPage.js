// New Post Form - Create new posts with useState and useRef
// Uses useRef for auto-focus and useState for form inputs

import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { postsApi } from '../services/api';
import './NewPostPage.css';

const NewPostPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  // Get current user from Redux store
  const currentUser = useSelector((state) => state.user.currentUser);
  
  // Form state using useState
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  
  // useRef for auto-focus on title input
  const titleInputRef = useRef(null);
  
  // Auto-focus title input when component mounts
  useEffect(() => {
    titleInputRef.current?.focus();
  }, []);

  // Create post mutation
  const createPostMutation = useMutation({
    mutationFn: postsApi.createPost,
    onSuccess: (newPost) => {
      // Clear form
      setTitle('');
      setContent('');
      
      // Invalidate posts cache to refresh feed
      queryClient.invalidateQueries(['posts']);
      
      // Navigate to the new post
      navigate(`/posts/${newPost.id}`);
    },
    onError: (error) => {
      console.error('Error creating post:', error);
      // You could show a toast notification here
    }
  });

  // Form validation
  const isFormValid = title.trim().length > 0 && content.trim().length > 0;

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!isFormValid) return;
    
    const postData = {
      title: title.trim(),
      content: content.trim(),
      author: currentUser?.name || 'Anonymous',
      createdAt: new Date().toISOString(),
      likesCount: 0,
      commentsCount: 0
    };
    
    createPostMutation.mutate(postData);
  };

  // Handle cancel - go back to feed
  const handleCancel = () => {
    navigate('/feed');
  };

  return (
    <div className="new-post-container">
      <header className="new-post-header">
        <h1>Create New Post</h1>
        <button 
          className="cancel-btn"
          onClick={handleCancel}
          disabled={createPostMutation.isLoading}
        >
          Cancel
        </button>
      </header>

      <form className="new-post-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Post Title *</label>
          <input
            id="title"
            ref={titleInputRef} // Auto-focus using useRef
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter your post title..."
            maxLength={100}
            disabled={createPostMutation.isLoading}
            required
          />
          <small className="char-count">
            {title.length}/100 characters
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="content">Post Content *</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind? Share your thoughts..."
            rows={8}
            maxLength={2000}
            disabled={createPostMutation.isLoading}
            required
          />
          <small className="char-count">
            {content.length}/2000 characters
          </small>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="cancel-btn"
            onClick={handleCancel}
            disabled={createPostMutation.isLoading}
          >
            Cancel
          </button>
          
          <button
            type="submit"
            className="submit-btn"
            disabled={!isFormValid || createPostMutation.isLoading}
          >
            {createPostMutation.isLoading ? 'Creating...' : 'Create Post'}
          </button>
        </div>

        {createPostMutation.error && (
          <div className="error-message">
            <p>Error creating post: {createPostMutation.error.message}</p>
            <small>Please try again or check your connection.</small>
          </div>
        )}
      </form>

      {/* Author preview */}
      <div className="author-preview">
        <small>
          Posting as: <strong>{currentUser?.name || 'Anonymous'}</strong>
        </small>
      </div>
    </div>
  );
};

export default NewPostPage;