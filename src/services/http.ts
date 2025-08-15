import { baseUrl } from "@/constants/apiUrls";
import axios from "axios";

export const http = axios.create({
  baseURL: baseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

http.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error)
);
