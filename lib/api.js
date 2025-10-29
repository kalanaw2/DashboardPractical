import axios from "axios";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

export const dashboardsApi = {
  list: () => axios.get(`${BASE_URL}/api/Dashboards`),
  get: (id) => axios.get(`${BASE_URL}/api/Dashboards/${id}`),
  create: (payload) => axios.post(`${BASE_URL}/api/Dashboards`, payload),
  update: (id, payload) => axios.put(`${BASE_URL}/api/Dashboards/${id}`, payload),
  remove: (id) => axios.delete(`${BASE_URL}/api/Dashboards/${id}`)
};
