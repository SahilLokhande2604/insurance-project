import axiosInstance from "./axiosInstance";
import { STORAGE_KEYS } from "../utils/constants";

export const authApi = {

  async login(username, password) {
  const response = await axiosInstance.post("/api/users/login", {
    username,
    password,
  });

  const { token, username: returnedUsername, role } = response.data;

  if (!token) {
    throw new Error("Invalid response from server");
  }
  const userInfo = {
    username: returnedUsername,
    role: role,
  };

  localStorage.setItem(STORAGE_KEYS.TOKEN, token);
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userInfo));

  return {
    user: userInfo,
    token,
  };
},

  async register(data) {
    const response = await axiosInstance.post("/api/users/register", {
      username: data.username,
      password: data.password,
      name: data.name,
      phone: data.phone,
    });

    return {
      success: true,
      message: response.data,
    };
  },

  async logout() {
    localStorage.removeItem(STORAGE_KEYS.USER);
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
  },

  async getAllUsers() {
    const response = await axiosInstance.get("/api/users");
    return response.data;
  }
};

export default authApi;

