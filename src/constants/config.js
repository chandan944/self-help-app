// 🔧 CONFIGURATION - CHANGE YOUR BACKEND URL HERE
export const API_BASE_URL = 'http://YOUR_IP_ADDRESS:8080'; // Change to your backend IP

// Example: 'http://192.168.1.100:8080' or 'https://api.yourapp.com'
// For Android Emulator: 'http://10.0.2.2:8080'
// For iOS Simulator: 'http://localhost:8080'

export const ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  
  // Diaries
  DIARIES: '/api/diaries',
  MY_DIARIES: '/api/diaries/me',
  PUBLIC_DIARIES: '/api/diaries/public',
  
  // Messages
  MESSAGES: '/api',
  MESSAGE_COMMENTS: (id) => `/api/${id}/comments`,
  ADMIN_MESSAGES: '/api/admin',
  
  // Habits
  HABITS: '/api/habits',
  MY_HABITS: '/api/habits/me',
  HABIT_LOG: '/api/habits/log',
  HABIT_DASHBOARD: '/api/habits/dashboard',
  HABIT_LOGS: (id) => `/api/habits/${id}/logs`,
  
  // Goals
  GOALS: '/api/goals',
  MY_GOALS: '/api/goals/me',
  GOAL_PROGRESS: '/api/goals/progress',
  GOAL_DASHBOARD: '/api/goals/dashboard',
  GOAL_PROGRESS_HISTORY: (id) => `/api/goals/${id}/progress`,
};