import axiosInstance from "./axiosInstance";

export const loginAdmin = (data) => {
  return axiosInstance.post("/auth/login", data);
};
