import api from "./api";

export const createLead = (payload) => api.post("/leads", payload).then((r) => r.data);
export const listLeads = (params) => api.get("/leads", { params }).then((r) => r.data);
export const updateLead = (id, payload) => api.patch(`/leads/${id}`, payload).then((r) => r.data);
export const dashboardStats = () => api.get("/dashboard/stats").then((r) => r.data);
