import axiosClient from "./axiosClient";

const userApi = {
  addFriend: async (email) => {
    const res = await axiosClient.post("/user/add-friend", { email });
    return res.data;
  },

  updateName: async (email, name) => {
    const res = await axiosClient.post("/user/update-name", { email, name });
    return res.data;
  },

  fetchMessages: async (friendEmail) => {
    const res = await axiosClient.post("/user/fetch-messages", { friendEmail });
    return res.data;
  },
};

export default userApi;
