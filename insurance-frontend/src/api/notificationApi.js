import axiosInstance from "./axiosInstance";

export const notificationApi = {

  async getUserNotifications() {
    const response = await axiosInstance.get(
      "/api/notifications/user"
    );
    return response.data;
  },

  async createNotification(data) {
    const response = await axiosInstance.post(
      "/api/notifications/send",
      data
    );
    return response.data;
  },

  async getAllNotifications() {
    const response = await axiosInstance.get(
      "/api/notifications"
    );
    return response.data;
  },

  async markAsRead(id) {
    const response = await axiosInstance.put(
      `/api/notifications/${id}/read`
    );
    return response.data;
  },

  async markAllAsRead() {
    await axiosInstance.put(
      `/api/notifications/user/read-all`
    );
  },

};