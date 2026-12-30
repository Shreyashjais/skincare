import AuthShell from "@/components/auth/authShell";
import ForgotPasswordFlow from "@/components/auth/forgotPasswordFlow";

export default function ForgotPasswordPage() {
  return (
    <AuthShell>
      <ForgotPasswordFlow />
    </AuthShell>
  );
}