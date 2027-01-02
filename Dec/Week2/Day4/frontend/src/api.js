
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/'
});

export const loginUser = (data) => {
  return API.post('login/', data);
};

export const registerUser = (data) => {
  return API.post('register/', data);
};

export const getProfile = (token) => {
  return API.get('profile/', {
    headers: {
      Authorization: `Token ${token}`
    }
  });
};

export const updateProfile = (userId, data, token) => {
  return API.put(`user-profile/${userId}/`, data, {
    headers: {
      Authorization: `Token ${token}`
    }
  });
};

export const logoutUser = (token) => {
  return API.post('logout/', {}, {
    headers: {
      Authorization: `Token ${token}`
    }
  });
};
