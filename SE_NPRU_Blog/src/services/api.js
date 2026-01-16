import axios from "axios";
import TokenService from "./token.service";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const instance = axios.create({
    baseURL: API_BASE_URL,
});

instance.interceptors.request.use((config) => {
    const token = TokenService.getAccessToken();
    if (token) {
        config.headers["x-access-token"] = token;
    }
    // Don't set Content-Type for FormData (let browser set it with boundary)
    if (!(config.data instanceof FormData)) {
        config.headers["Content-Type"] = "application/json";
    }
    return config;
});

export default instance;