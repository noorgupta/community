// New Post Form - Create new posts with useState and useRef
// Auto-focuses title field and handles form submission

import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { createPost } from '../services/api';
import './NewPostForm.css';

const NewPostForm = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const currentUser = useSelector((state) => state.user.currentUser);
  
  // Form state using useState
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  
  // useRef for auto-focus
  const titleInputRef = useRef(null);
  
  // Auto-focus title input when component mounts
  useEffect(() => {
    titleInputRef.current?.focus();
  }, []);

  // Create post mutation
  const createPostMutation = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      // Clear form and navigate to feed
      setTitle('');
      setContent('');
      queryClient.invalidateQueries(['posts']);
      navigate('/feed');
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (title.trim() && content.trim()) {
      createPostMutation.mutate({
        title: title.trim(),
        content: content.trim(),
        author: currentUser?.name || 'Anonymous',
        createdAt: new Date().toISOString(),
        likesCount: 0,
        commentsCount: 0
      });
    }
  };

  const handleCancel = () => {
    navigate('/feed');
  };

  return (
    <div className="new-post-container">
      <div className="new-post-header">
        <h2>Create New Post</h2>
        <button className="cancel-btn" onClick={handleCancel}>
          Cancel
        </button>
      </div>

      <form className="new-post-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            ref={titleInputRef} // Auto-focus using useRef
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter post title..."
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            rows={8}
            required
          />
        </div>

        <div className="form-actions">
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
          <button 
            type="submit" 
            disabled={createPostMutation.isLoading || !title.trim() || !content.trim()}
            className="submit-btn"
          >
            {createPostMutation.isLoading ? 'Creating...' : 'Create Post'}
          </button>
        </div>

        {createPostMutation.error && (
          <div className="error-message">
            Error creating post: {createPostMutation.error.message}
          </div>
        )}
      </form>

      <div className="posting-as">
        Posting as: <strong>{currentUser?.name || 'Anonymous'}</strong>
      </div>
    </div>
  );
};

export default NewPostForm;