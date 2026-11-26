import api from "./api";

export const searchPackages = (params) => api.get("/packages", { params }).then((r) => r.data);
export const getPackage = (slug) => api.get(`/packages/${slug}`).then((r) => r.data);
export const packageCounts = () => api.get("/packages/counts").then((r) => r.data);
export const getDepartures = (id) => api.get(`/packages/${id}/departures`).then((r) => r.data);
export const getQuote = (id, payload) => api.post(`/packages/${id}/quote`, payload).then((r) => r.data);
export const wizardRecommend = (payload) => api.post("/packages/wizard", payload).then((r) => r.data);
export const publishPackage = (id) => api.post(`/packages/${id}/publish`).then((r) => r.data);
export const unpublishPackage = (id) => api.post(`/packages/${id}/unpublish`).then((r) => r.data);
export const listDestinations = (params) => api.get("/destinations", { params }).then((r) => r.data);
