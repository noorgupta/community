// Comments Component - Lazy loaded for better performance
// Fetches and displays comments for a specific post

import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { getComments, createComment } from '../services/api';
import './Comments.css';

const Comments = ({ postId }) => {
  const queryClient = useQueryClient();
  const currentUser = useSelector((state) => state.user.currentUser);
  const [newComment, setNewComment] = useState('');
  const [showForm, setShowForm] = useState(false);

  // Fetch comments for this post
  const { data: comments = [], isLoading, error } = useQuery({
    queryKey: ['comments', postId],
    queryFn: () => getComments(postId),
  });

  // Create comment mutation
  const createCommentMutation = useMutation({
    mutationFn: (commentData) => createComment(postId, commentData),
    onSuccess: () => {
      setNewComment('');
      setShowForm(false);
      queryClient.invalidateQueries(['comments', postId]);
      queryClient.invalidateQueries(['posts']);
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      createCommentMutation.mutate({
        content: newComment.trim(),
        author: currentUser?.name || 'Anonymous',
        createdAt: new Date().toISOString(),
      });
    }
  };

  if (isLoading) {
    return <div className="comments-loading">Loading comments...</div>;
  }

  if (error) {
    return <div className="comments-error">Error loading comments: {error.message}</div>;
  }

  return (
    <div className="comments-container">
      {/* Comments list */}
      <div className="comments-list">
        {comments.length === 0 ? (
          <p className="no-comments">No comments yet. Be the first to comment!</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="comment">
              <div className="comment-header">
                <strong>{comment.author}</strong>
                <span className="comment-date">
                  {comment.createdAt 
                    ? new Date(comment.createdAt).toLocaleDateString()
                    : 'Unknown date'
                  }
                </span>
              </div>
              <p className="comment-content">{comment.content}</p>
            </div>
          ))
        )}
      </div>

      {/* Add comment form */}
      <div className="add-comment-section">
        {!showForm ? (
          <button 
            className="show-comment-form-btn"
            onClick={() => setShowForm(true)}
          >
            💬 Add a comment
          </button>
        ) : (
          <form className="comment-form" onSubmit={handleSubmit}>
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write your comment..."
              rows={3}
              required
            />
            <div className="comment-form-actions">
              <button type="button" onClick={() => setShowForm(false)}>
                Cancel
              </button>
              <button 
                type="submit" 
                disabled={createCommentMutation.isLoading || !newComment.trim()}
              >
                {createCommentMutation.isLoading ? 'Posting...' : 'Post Comment'}
              </button>
            </div>
          </form>
        )}
      </div>

      {createCommentMutation.error && (
        <div className="comment-error">
          Error posting comment: {createCommentMutation.error.message}
        </div>
      )}
    </div>
  );
};

export default Comments;