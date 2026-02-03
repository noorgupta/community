// Complete API service - handles all backend communication
// All API functions for posts, comments, and likes

const BASE_URL = 'http://localhost:5000';

// Handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
};

// Get all posts for feed
export const getAllPosts = async () => {
  const response = await fetch(`${BASE_URL}/posts`);
  return handleResponse(response);
};

// Get single post by ID
export const getPostById = async (postId) => {
  const response = await fetch(`${BASE_URL}/posts/${postId}`);
  return handleResponse(response);
};

// Create new post
export const createPost = async (postData) => {
  const response = await fetch(`${BASE_URL}/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(postData),
  });
  return handleResponse(response);
};

// Like a post
export const likePost = async (postId) => {
  const response = await fetch(`${BASE_URL}/posts/${postId}/like`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return handleResponse(response);
};

// Get comments for a post
export const getComments = async (postId) => {
  const response = await fetch(`${BASE_URL}/posts/${postId}/comments`);
  return handleResponse(response);
};

// Create a comment
export const createComment = async (postId, commentData) => {
  const response = await fetch(`${BASE_URL}/posts/${postId}/comments`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commentData),
  });
  return handleResponse(response);
};