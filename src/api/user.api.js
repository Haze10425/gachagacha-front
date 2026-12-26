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

// 내 정보 조회 (쿠키 검증 겸용)
export const getMe = async () => {
  const { data } = await api.get("/users/me");
  return data;
};

// 로그아웃 (서버가 쿠키 삭제)
export const logout = async () => {
  await api.post("/users/logout");
};
