import {
  registerRequest,
  loginRequest,
  meRequest,
} from "../api/authApi";

export const registerUser = async (userData) => {
  const response = await registerRequest(userData);

  return response.data;
};

export const loginUser = async (loginData) => {
  const response = await loginRequest(loginData);

  return response.data;
};

export const getCurrentUser = async (token) => {
  const response = await meRequest(token);

  return response.data;
};