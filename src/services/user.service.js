import api from "./api";

export const listUsers = () => api.get("/users").then((r) => r.data);
export const createStaff = (payload) => api.post("/users", payload).then((r) => r.data);
export const updateUser = (id, payload) => api.patch(`/users/${id}`, payload).then((r) => r.data);
