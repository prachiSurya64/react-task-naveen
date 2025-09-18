import axios from 'axios';

const base = import.meta.env.VITE_API_BASE_URL || 'https://crudcrud.com/api/your-endpoint-id';
const api = axios.create({ baseURL: base });

const normalize = (book) => {
  if (!book) return book;
  const normalized = { ...book };
  if (book._id && !book.id) normalized.id = book._id;
  return normalized;
};

export const fetchBooks = async () => {
  try {
    const res = await api.get('/books');
    if (Array.isArray(res.data)) return res.data.map(normalize);
    return res.data;
  } catch (error) {
   if (error.response?.data?.includes("Endpoint has exceeded allowed number of requests")) {
      error.isLimitReached = true;
    }
    throw error; 
  }
};

export const createBook = async (book) => {
  try {
    const res = await api.post('/books', book);
    return normalize(res.data);
  } catch (error) {
    console.error("Error creating book:", error?.response?.data || error.message);
    throw error;
  }
};

export const updateBook = async (id, book) => {
  try {
    const res = await api.put(`/books/${id}`, book);
    return normalize(res.data);
  } catch (error) {
    console.error("Error updating book:", error?.response?.data || error.message);
    throw error;
  }
};

export const deleteBook = async (id) => {
  try {
    const res = await api.delete(`/books/${id}`);
    return res.data;
  } catch (error) {
    console.error("Error deleting book:", error?.response?.data || error.message);
    throw error;
  }
};
