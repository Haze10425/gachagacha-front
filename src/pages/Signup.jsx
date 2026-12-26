import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { H1 } from "../lib/ui.js";
import { Button, Panel, Field, Checkbox, Loader } from "../components";
import { checkEmail, signup } from "@/api/user.api.js";
import { getErrorMessage } from "@/api/axios.js";
import { isValidEmail, getPasswordError } from "@/lib/validators.js";

const TERMS = [
  { key: "tos", label: "이용약관 동의", required: true },
  { key: "privacy", label: "개인정보 수집·이용 동의", required: true },
];

export default function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    passwordConfirm: "",
  });

  // 중복 확인 결과: { email, available, message } 또는 null
  const [emailCheck, setEmailCheck] = useState(null);
  const [checkingEmail, setCheckingEmail] = useState(false);

  const [agreements, setAgreements] = useState({
    tos: false,
    privacy: false,
  });

  const [showValidation, setShowValidation] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const normalizedEmail = formData.email.trim().toLowerCase();
  const emailValid = isValidEmail(normalizedEmail);
  const emailChecked =
    emailCheck?.email === normalizedEmail && emailCheck.available === true;

  const passwordError = getPasswordError(formData.password);
  const passwordValid = passwordError === null;
  const passwordMatch = formData.password === formData.passwordConfirm;

  const requiredAgreementsChecked = TERMS.filter((term) => term.required).every(
    (term) => agreements[term.key]
  );

  const allAgreementsChecked = TERMS.every((term) => agreements[term.key]);

  const canSubmit =
    emailValid &&
    emailChecked &&
    passwordValid &&
    passwordMatch &&
    requiredAgreementsChecked &&
    !submitting;

  const emailTone = emailCheck
    ? emailCheck.available
      ? "ok"
      : "err"
    : undefined;

  const emailHelp =
    emailCheck?.message ||
    (showValidation && !emailValid && "올바른 이메일 형식이 아닙니다.") ||
    (showValidation && !emailChecked && "이메일 중복 확인을 해주세요.") ||
    undefined;

  const handleInputChange = (fieldName) => (event) => {
    const value = event.target.value;

    setFormData((previousData) => ({
      ...previousData,
      [fieldName]: value,
    }));

    if (fieldName === "email") setEmailCheck(null);

    setSubmitMessage("");
  };

  const handleAllAgreementChange = (checked) => {
    setAgreements(Object.fromEntries(TERMS.map((term) => [term.key, checked])));
  };

  const handleAgreementChange = (termKey, checked) => {
    setAgreements((previousAgreements) => ({
      ...previousAgreements,
      [termKey]: checked,
    }));
  };

  const handleEmailCheck = async () => {
    if (!emailValid || checkingEmail) return;

    setCheckingEmail(true);
    setEmailCheck(null);

    try {
      const { available, message } = await checkEmail(normalizedEmail);
      setEmailCheck({ email: normalizedEmail, available, message });
    } catch (error) {
      setEmailCheck({
        email: normalizedEmail,
        available: false,
        message: getErrorMessage(error, "이메일 확인에 실패했습니다."),
      });
    } finally {
      setCheckingEmail(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setShowValidation(true);

    if (!canSubmit) return;

    try {
      setSubmitting(true);
      setSubmitMessage("");

      await signup(normalizedEmail, formData.password);

      alert("회원가입이 완료되었습니다.");

      navigate("/login", { replace: true });
    } catch (error) {
      setSubmitMessage(getErrorMessage(error, "회원가입에 실패했습니다."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex justify-center">
      <Panel size="lg">
        <h1 className={`${H1} mb-5 text-center`}>회원가입</h1>

        <form onSubmit={handleSubmit}>
          <Field
            id="su-email"
            label="이메일"
            type="email"
            placeholder="이메일을 입력하세요."
            value={formData.email}
            onChange={handleInputChange("email")}
            maxLength={100}
            tone={emailTone}
            help={emailHelp}
            right={
              <Button
                type="button"
                size="sm"
                className="min-w-[88px]"
                disabled={!emailValid || checkingEmail}
                variant="mint"
                onClick={handleEmailCheck}
              >
                {checkingEmail ? <Loader size="sm" /> : "중복확인"}
              </Button>
            }
          />

          <div className="grid gap-x-3.5 md:grid-cols-2">
            <Field
              id="su-pw"
              label="비밀번호"
              type="password"
              autoComplete="new-password"
              value={formData.password}
              onChange={handleInputChange("password")}
              maxLength={72}
              tone={showValidation && !passwordValid ? "err" : undefined}
              help={
                showValidation && !passwordValid ? passwordError : undefined
              }
            />

            <Field
              id="su-pw2"
              label="비밀번호 확인"
              type="password"
              autoComplete="new-password"
              value={formData.passwordConfirm}
              onChange={handleInputChange("passwordConfirm")}
              tone={showValidation && !passwordMatch ? "err" : undefined}
              help={
                showValidation && !passwordMatch
                  ? "비밀번호가 일치하지 않습니다."
                  : undefined
              }
            />
          </div>

          <p className="-mt-2 mb-4 text-[13px] text-muted">
            8~72자, 대문자,소문자,숫자,특수문자를 각각 1개 이상 포함해야 합니다.
          </p>

          <fieldset className="mt-1.5 mb-5 rounded-2xl border-[3px] border-ink bg-bg px-4 py-3">
            <legend className="sr-only">약관 동의</legend>

            <Checkbox
              strong
              checked={allAgreementsChecked}
              onChange={handleAllAgreementChange}
            >
              전체 동의
            </Checkbox>

            {TERMS.map((term) => (
              <Checkbox
                key={term.key}
                checked={agreements[term.key]}
                onChange={(checked) => handleAgreementChange(term.key, checked)}
                note={term.required ? "필수" : "선택"}
              >
                {term.label}
              </Checkbox>
            ))}
          </fieldset>

          {showValidation && !requiredAgreementsChecked && (
            <p className="mb-3 text-sm text-danger">
              필수 약관에 동의해 주세요.
            </p>
          )}

          {submitMessage && (
            <p className="mb-3 text-sm text-danger">{submitMessage}</p>
          )}

          <Button type="submit" variant="pink" block disabled={submitting}>
            {submitting ? <Loader size="sm" /> : "가입하기"}
          </Button>
        </form>
      </Panel>
    </div>
  );
}
