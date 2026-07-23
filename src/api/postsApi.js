import {
  addPostToCache,
  getCachedAllPosts,
  getCachedUserPosts,
  removePostFromCache,
  setCachedAllPosts,
  setCachedUserPosts,
  updatePostInCache,
} from "../utils/postsCache";

const BASE_URL = "https://jsonplaceholder.typicode.com";

async function handleResponse(response, message) {
  if (!response.ok) {
    throw new Error(message);
  }
  return response.json();
}

export async function getAllPosts({ skipCache = false } = {}) {
  if (!skipCache) {
    const cached = getCachedAllPosts();
    if (cached) return { data: cached, fromCache: true };
  }

  const response = await fetch(`${BASE_URL}/posts`);
  const data = await handleResponse(response, "Failed to fetch posts");
  setCachedAllPosts(data);
  return { data, fromCache: false };
}

export async function getPosts(userId = 1, { skipCache = false } = {}) {
  if (!skipCache) {
    const cached = getCachedUserPosts(userId);
    if (cached) return { data: cached, fromCache: true };
  }

  const response = await fetch(`${BASE_URL}/posts?userId=${userId}`);
  const data = await handleResponse(response, "Failed to fetch posts");
  setCachedUserPosts(userId, data);
  return { data, fromCache: false };
}

export async function createPost({ title, body, userId = 1 }) {
  const response = await fetch(`${BASE_URL}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, body, userId }),
  });
  const newPost = await handleResponse(response, "Failed to create post");
  addPostToCache({ ...newPost, userId });
  return newPost;
}

export async function updatePost(id, { title, body, userId = 1 }) {
  const response = await fetch(`${BASE_URL}/posts/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, title, body, userId }),
  });
  const updatedPost = await handleResponse(response, "Failed to update post");
  updatePostInCache({ ...updatedPost, userId });
  return updatedPost;
}

export async function deletePost(id, userId = 1) {
  const response = await fetch(`${BASE_URL}/posts/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete post");
  }

  removePostFromCache(id, userId);
}
