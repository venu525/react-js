import axios from "axios";

const API = "http://localhost:3001/roles";

export const getRoles = () => axios.get(API);
export const getRole = (id) => axios.get(`${API}/${id}`);
export const addRole = (data) => axios.post(API,data);
export const updateRole = (id,data) => axios.put(`${API}/${id}`,data);
export const deleteRole = (id) => axios.delete(`${API}/${id}`);