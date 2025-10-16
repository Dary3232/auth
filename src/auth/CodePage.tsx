import { useNavigate } from "react-router-dom";
import { CodeForm } from "./CodeForm";

export function CodePage() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: "var(--colorBgLayout, rgba(245,245,245,1))" }}
    >
      <div className="max-w-[440px] bg-white rounded-md p-8 w-full">
        <CodeForm
          onBack={() => navigate("/")}
          onSuccess={() => navigate("/auth/success")}
        />
      </div>
    </div>
  );
}
