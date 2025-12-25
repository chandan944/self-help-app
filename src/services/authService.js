import api from './api';
import { ENDPOINTS } from '../constants/config';

// Login
export const login = async (email, password) => {
  const response = await api.post(ENDPOINTS.LOGIN, { email, password });
  return response.data;
};

// Register
export const register = async (name, email, password) => {
  const response = await api.post(ENDPOINTS.REGISTER, { name, email, password });
  return response.data;
};

// Get current user (from token)
export const getCurrentUser = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};