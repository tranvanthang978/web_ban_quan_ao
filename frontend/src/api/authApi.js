import axiosClient from "./axiosClient";

const authApi = {
  login(data) {
    const url = '/Auth/Login';
    return axiosClient.post(url, data);
  },

  register(data) {
    const url = '/Auth/Register';
    return axiosClient.post(url, data);
  },

  changePassword(data) {
    const url = '/Auth/change-password';
    // Convert camelCase to PascalCase for backend
    return axiosClient.post(url, {
      CurrentPassword: data.currentPassword,
      NewPassword: data.newPassword,
      ConfirmPassword: data.confirmPassword
    });
  }
};

export default authApi;