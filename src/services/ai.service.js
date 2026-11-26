import api from "./api";

export const chat = (message) => api.post("/ai/chat", { message }).then((r) => r.data);
