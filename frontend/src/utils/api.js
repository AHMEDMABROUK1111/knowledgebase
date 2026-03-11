import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// --- Notebooks ---
export const getNotebooks = (params = {}) => api.get('/notebooks/', { params });
export const getNotebook = (id) => api.get(`/notebooks/${id}/`);
export const createNotebook = (data) => api.post('/notebooks/', data);
export const updateNotebook = (id, data) => api.put(`/notebooks/${id}/`, data);
export const deleteNotebook = (id) => api.delete(`/notebooks/${id}/`);
export const toggleNotebookPin = (id) => api.patch(`/notebooks/${id}/toggle_pin/`);

// --- Books ---
export const getBooks = (params = {}) => api.get('/books/', { params });
export const getBook = (id) => api.get(`/books/${id}/`);
export const createBook = (data) => api.post('/books/', data);
export const updateBook = (id, data) => api.put(`/books/${id}/`, data);
export const deleteBook = (id) => api.delete(`/books/${id}/`);
export const toggleBookPin = (id) => api.patch(`/books/${id}/toggle_pin/`);

// --- Articles ---
export const getArticles = (params = {}) => api.get('/articles/', { params });
export const getArticle = (id) => api.get(`/articles/${id}/`);
export const createArticle = (data) => api.post('/articles/', data);
export const updateArticle = (id, data) => api.put(`/articles/${id}/`, data);
export const deleteArticle = (id) => api.delete(`/articles/${id}/`);
export const toggleArticleRead = (id) => api.patch(`/articles/${id}/toggle_read/`);
export const toggleArticlePin = (id) => api.patch(`/articles/${id}/toggle_pin/`);

// --- Tags ---
export const getTags = () => api.get('/tags/');
export const createTag = (data) => api.post('/tags/', data);
export const deleteTag = (id) => api.delete(`/tags/${id}/`);

// --- Global ---
export const getStats = () => api.get('/stats/');
export const searchAll = (q) => api.get('/search/', { params: { q } });

export default api;
