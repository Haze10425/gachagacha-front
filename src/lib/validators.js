export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 100;

// 위반한 규칙 중 첫 번째 메시지를 반환, 통과하면 null
export const getPasswordError = (password) => {
  if (password.length < 8 || password.length > 72)
    return "비밀번호는 8자 이상 72자 이하여야 합니다.";
  if (!/[A-Z]/.test(password)) return "비밀번호에 대문자를 포함해야 합니다.";
  if (!/[a-z]/.test(password)) return "비밀번호에 소문자를 포함해야 합니다.";
  if (!/[0-9]/.test(password)) return "비밀번호에 숫자를 포함해야 합니다.";
  if (!/[^A-Za-z0-9]/.test(password))
    return "비밀번호에 특수문자를 포함해야 합니다.";
  return null;
};