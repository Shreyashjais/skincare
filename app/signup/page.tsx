import AuthShell from "@/components/auth/authShell";
import SignupFlow from "@/components/auth/signUpFlow";


export default function SignupPage() {
  return (
    <AuthShell>
      <SignupFlow />
    </AuthShell>
  );
}