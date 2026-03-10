import axios from "../api/axios";

// Fetch Users
export const getUsers = async () => {
  const res = await axios.get("/users");
  return res.data;
};
// Add User
export const createUser = async (user) => {
  const res = await axios.put("/users", user);
  return res.data;
};
// Delete User
export const deleteUser = async (id) => {
  const res = await axios.delete(`/users/${id}`);
  return res.data;
};
