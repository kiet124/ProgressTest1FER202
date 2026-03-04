import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001",
  timeout: 8000,
  headers: { "Content-Type": "application/json" },
});

export default api;