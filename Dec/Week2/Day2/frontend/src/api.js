
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/'
});

// Login API
export const loginUser = (data) => {
  return API.post('login/', data);
};

// Register API
export const registerUser = (data) => {
  return API.post('register/', data);
};

// Profile API
export const getProfile = (token) => {
  return API.get('profile/', {
    headers: {
      Authorization: `Token ${token}`
    }
  });
};

// Logout API
export const logoutUser = (token) => {
  return API.post('logout/', {}, {
    headers: {
      Authorization: `Token ${token}`
    }
  });
};
