import axios from "axios";

// 2-4. create a custom axios instance with a base URL
const API = axios.create({
  baseURL: "http://localhost:8080/api",
});

// attach token if logged in
//5. interceptor: runs before every request made with API
API.interceptors.request.use((req) => {
  // 7. get token from localStorage (saved during login)
  const token = localStorage.getItem("token");
  // 8. if token exists, attach it to the Authorization header
  if (token) req.headers.Authorization = `Bearer ${token}`;
  // 9. return the request so axios can proceed
  return req;
});
// 11. export the configured API instance
export default API;
