
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';
const api = axios.create({ 
  baseURL: `${BACKEND_URL}/api` 
});

let access = localStorage.getItem("access");
let refresh = localStorage.getItem("refresh");
if (access) api.defaults.headers.common.Authorization = `Bearer ${access}`;

api.interceptors.response.use(
  r => r,
  async err => {
    const original = err.config || {};
    if (err.response?.status === 401 && refresh && !original._retry) {
      original._retry = true;
      try {
        const { data } = await axios.post(`${BACKEND_URL}/api/auth/refresh`, { refresh });
        access = data.access; 
        refresh = data.refresh;
        localStorage.setItem("access", access);
        localStorage.setItem("refresh", refresh);
        api.defaults.headers.common.Authorization = `Bearer ${access}`;
        original.headers = original.headers || {};
        original.headers.Authorization = `Bearer ${access}`;
        return api(original);
      } catch {
        localStorage.clear();
        window.location.href = "/admin/login";
      }
    }
    return Promise.reject(err);
  }
);

export default api;
