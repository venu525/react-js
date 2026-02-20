import axios from "axios";

const API_URL = "http://localhost:3001/users";

export const getUsers = () => axios.get(API_URL);

export const addUser = (user) => axios.post(API_URL, user);

export const deleteUser = (id) => axios.delete(`${API_URL}/${id}`);

export const updateUser = (id, user) =>
  axios.put(`${API_URL}/${id}`, user);