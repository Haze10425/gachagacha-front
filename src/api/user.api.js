import api from "./axios.js";

// 이메일 중복 확인
export const checkEmail = async (email) => {
  const { data } = await api.get("/users/check-email", { params: { email } });
  return data;
};

// 회원가입
export const signup = async (email, password) => {
  const { data } = await api.post("/users/signup", { email, password });
  return data;
};

// 로그인
export const login = async (email, password) => {
  const { data } = await api.post("/users/login", { email, password });
  return data;
};
