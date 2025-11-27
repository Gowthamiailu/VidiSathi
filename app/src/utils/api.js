const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function to make API requests
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = localStorage.getItem('token');

  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body);
  }

  try {
    const response = await fetch(url, config);
    
    // Check if response is JSON
    let data;
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      throw new Error(text || 'Server returned an error');
    }

    if (!response.ok) {
      throw new Error(data.message || data.error || 'Something went wrong');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    
    // Handle network errors
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Cannot connect to backend server. Please make sure the backend server is running on http://localhost:5000. Go to the backend folder and run: npm start');
    }
    
    // Re-throw with the error message
    throw error;
  }
}

// Authentication API
export const authAPI = {
  register: async (userData) => {
    return apiRequest('/auth/register', {
      method: 'POST',
      body: userData,
    });
  },

  login: async (email, password) => {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: { email, password },
    });
  },

  getCurrentUser: async () => {
    return apiRequest('/auth/me');
  },
};

// Complaints API
export const complaintsAPI = {
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/complaints${queryString ? `?${queryString}` : ''}`);
  },

  getById: async (id) => {
    return apiRequest(`/complaints/${id}`);
  },

  create: async (complaintData) => {
    return apiRequest('/complaints', {
      method: 'POST',
      body: complaintData,
    });
  },

  update: async (id, complaintData) => {
    return apiRequest(`/complaints/${id}`, {
      method: 'PUT',
      body: complaintData,
    });
  },

  delete: async (id) => {
    return apiRequest(`/complaints/${id}`, {
      method: 'DELETE',
    });
  },
};

// Analysis API
export const analysisAPI = {
  analyze: async (text) => {
    return apiRequest('/analysis', {
      method: 'POST',
      body: { text },
    });
  },
};

// Token management
export const tokenService = {
  getToken: () => localStorage.getItem('token'),
  setToken: (token) => localStorage.setItem('token', token),
  removeToken: () => localStorage.removeItem('token'),
};

