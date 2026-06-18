import axios from "axios";
import type { AuthResponse, User } from "../types/user";

const BASE_URL = "http://localhost:5000";

export const register = async (
  name: string,
  email: string,
  password: string,
): Promise<AuthResponse> => {
  const res = await axios.post(`${BASE_URL}/auth/register`, {
    name,
    email,
    password,
  });
  return res.data;
};

export const login = async (
  email: string,
  password: string,
): Promise<AuthResponse> => {
  const res = await axios.post(`${BASE_URL}/auth/login`, { email, password });
  return res.data;
};

export const getProfile = async (token: string): Promise<User> => {
  const res = await axios.get(`${BASE_URL}/user/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const updateProfile = async (
  token: string,
  updates: { name?: string; password?: string },
): Promise<User> => {
  const res = await axios.put(`${BASE_URL}/user/me`, updates, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
