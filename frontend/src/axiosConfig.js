import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080", // your backend port
});

export default api;
