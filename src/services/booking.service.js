import api from "./api";

export const createBooking = (payload) => api.post("/bookings", payload).then((r) => r.data);
export const myBookings = () => api.get("/bookings/me").then((r) => r.data);
export const allBookings = () => api.get("/bookings").then((r) => r.data);
export const payBooking = (id, payload = {}) => api.post(`/bookings/${id}/pay`, payload).then((r) => r.data);
