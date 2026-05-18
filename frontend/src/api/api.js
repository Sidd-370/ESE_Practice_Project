import axios from "axios";

const rawBaseURL = import.meta.env.VITE_API_URL || "";
const normalizedBaseURL = rawBaseURL.replace(/\/$/, "");
const baseURL = normalizedBaseURL.endsWith("/api")
  ? normalizedBaseURL
  : `${normalizedBaseURL}/api`;

const API = axios.create({
  baseURL,
});

export default API;
