import { createContext, useContext, useEffect, useState } from "react";
import * as userApi from "@/api/user.api.js";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 앱 시작 시 쿠키가 유효한지 서버에 확인 (없거나 만료면 401 → 비로그인)
  useEffect(() => {
    userApi
      .getMe()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  // axios 인터셉터가 만료를 감지하면 로그아웃 상태로 전환
  useEffect(() => {
    const handleExpired = () => setUser(null);
    window.addEventListener("auth:expired", handleExpired);
    return () => window.removeEventListener("auth:expired", handleExpired);
  }, []);

  const loginUser = async (email, password) => {
    const userData = await userApi.login(email, password);
    setUser(userData);
  };

  const logoutUser = async () => {
    try {
      await userApi.logout();
    } finally {
      setUser(null); // 서버 요청이 실패해도 화면은 로그아웃 처리
    }
  };

  // 서버가 쿠키를 지우고, 화면 상태도 비움
  const value = {
    user,
    loginUser,
    logoutUser,
  };

  return (
    <UserContext.Provider value={{ user, loading, loginUser, logoutUser }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);
