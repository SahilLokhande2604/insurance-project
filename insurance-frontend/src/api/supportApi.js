import axiosInstance from './axiosInstance';

export const supportApi = {

  async raiseIssue(data) {
    const params = new URLSearchParams();

    params.append('subject', data.subject);
    params.append('description', data.description);

    if (data.policyId) {
      params.append('policyId', data.policyId);
    }

    const response = await axiosInstance.post(
      `/api/support/tickets/issue?${params.toString()}`
    );

    return response.data;
  },

  async requestPolicyChange(data) {
    const response = await axiosInstance.post(
      `/api/support/tickets/policy-change`,
      {
        policyId: data.policyId,
        changeType: data.changeType,
        details: data.details,
      }
    );

    return response.data;
  },

  async getTicketById(id) {
    const response = await axiosInstance.get(
      `/api/support/tickets/${id}`
    );
    return response.data;
  },

  async getTicketsByUser() {
    const response = await axiosInstance.get(
      `/api/support/tickets`
    );
    return response.data;
  },

  async getAllTickets() {
    const response = await axiosInstance.get(
      `/api/support/tickets`
    );
    return response.data;
  },

  async takeAdminAction(ticketId, actionData) {
    const response = await axiosInstance.put(
      `/api/support/tickets/${ticketId}/action`,
      {
        status: actionData.status,
        adminRemarks: actionData.adminRemarks
      }
    );

    return response.data;
  }

};

export default supportApi;