import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
});

// 서버가 내려준 에러 메시지 추출 (서버 응답이 없으면 fallback)
export const getErrorMessage = (error, fallback = "요청에 실패했습니다.") =>
  error.response?.data?.message ?? fallback;

export default api;
