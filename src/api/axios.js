import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // 쿠키를 요청에 포함하고, 응답의 Set-Cookie를 저장
});

// 로그인 이후 요청에서 401이 오면 세션 만료로 보고 알림
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url;
    const isAuthCheck = url === "/users/login" || url === "/users/me";

    if (error.response?.status === 401 && !isAuthCheck) {
      window.dispatchEvent(new Event("auth:expired"));
    }
    return Promise.reject(error);
  }
);

export const getErrorMessage = (error, fallback = "요청에 실패했습니다.") =>
  error.response?.data?.message ?? fallback;

export default api;
