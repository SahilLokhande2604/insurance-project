import axiosInstance from "./axiosInstance";

export const claimApi = {

  async getAllClaims() {
    const response = await axiosInstance.get("/api/claims/admin/all");
    return response.data;
  },

  async submitClaim(claim) {
    const response = await axiosInstance.post(
      "/api/claims/add",
      claim
    );
    return response.data;
  },

  async getUserClaims() {
    const response = await axiosInstance.get("/api/claims/user");
    return response.data;
  },

  async getClaimStatus(claimId) {
    const response = await axiosInstance.get(
      `/api/claims/user/status/${claimId}`
    );
    return response.data;
  },

  async processClaim(claimId, action) {
    const response = await axiosInstance.post(
      `/api/claims/admin/review/${claimId}`,
      null,
      { params: { action } }
    );
    return response.data;
  },
};

export default claimApi;