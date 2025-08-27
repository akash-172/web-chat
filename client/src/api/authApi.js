import axiosClient from "./axiosClient";

const authApi = {
  checkAuth: async () => {
    const res = await axiosClient.get("/auth/check-auth");
    return res.data;
  },

  login: async (email, password) => {
    console.log(email, password);
    const res = await axiosClient.post("/auth/login", { email, password });
    return res.data;
  },

  register: async (name, email, password) => {
    const res = await axiosClient.post("/auth/register", {
      name,
      email,
      password,
    });
    return res.data;
  },

  logout: async () => {
    const res = await axiosClient.post("/auth/logout");
    return res?.data;
  },
};

export default authApi;
