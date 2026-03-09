/**
 * API endpoint configuration
 */
const API_BASE = import.meta.env.VITE_API_URL || '/api';

export const endpoints = {
  contact: `${API_BASE}/contact`,
  // Add more as needed
};

export default { endpoints };
