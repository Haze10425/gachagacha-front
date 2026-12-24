import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { H1 } from "@/lib/ui.js";
import { Button, Panel, Field, Checkbox, Loader } from "@/components";
import { login } from "@/api/user.api.js";
import { useUser } from "@/contexts/UserContext.jsx";

export default function Login() {
  const navigate = useNavigate();
  const { loginUser } = useUser();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      setError("");
      setLoading(true);

      const userData = await login(email, password);

      loginUser(userData);
      navigate("/");
    } catch (error) {
      setError(error.response?.data?.message || "로그인에 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center">
      <Panel size="lg" className="self-center w-2/5">
        <h1 className={`${H1} mb-5 text-center`}>로그인</h1>

        <form onSubmit={onSubmit}>
          <Field
            id="login-email"
            label="이메일"
            type="email"
            placeholder="capsule@example.com"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Field
            id="login-pw"
            label="비밀번호"
            type={showPw ? "text" : "password"}
            placeholder="비밀번호"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            right={
              <button
                type="button"
                className="cursor-pointer text-sm text-muted underline"
                onClick={() => setShowPw((previousValue) => !previousValue)}
              >
                {showPw ? "숨기기" : "보기"}
              </button>
            }
          />

          <div className="-mt-1 mb-5 flex items-center justify-between">
            <Checkbox checked={remember} onChange={setRemember}>
              로그인 상태 유지
            </Checkbox>

            <Link to="/login" className="text-sm text-muted">
              아이디·비밀번호 찾기
            </Link>
          </div>

          {error && <p className="mb-3 text-sm text-red-500">{error}</p>}

          <Button type="submit" variant="pink" block disabled={loading}>
            {loading ? <Loader size="sm" /> : "로그인"}
          </Button>
        </form>

        <p className="mt-5 text-center text-muted">
          아직 계정이 없나요?{" "}
          <Link
            to="/signup"
            className="border-b-[3px] border-pink font-bold text-ink no-underline"
          >
            회원가입
          </Link>
        </p>
      </Panel>
    </div>
  );
}
