import { useNavigate } from "react-router-dom";
import { EmailPasswordForm } from "./EmailPasswordForm.tsx";
import { generateAuthCode } from "../utils/form";

export function AuthPage() {
  const navigate = useNavigate();

  function handleCredentialsSubmit(): void {
    const code = generateAuthCode();
    localStorage.setItem('authCode', code);
    alert(`Ваш код: ${code}`);
    navigate("/auth/code", { state: { code } });
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: "var(--colorBgLayout, rgba(245,245,245,1))" }}>
      <div className="max-w-[440px] bg-white rounded-md p-8 w-full">
        <EmailPasswordForm onSubmit={handleCredentialsSubmit} />
      </div>
    </div>
  );
}
