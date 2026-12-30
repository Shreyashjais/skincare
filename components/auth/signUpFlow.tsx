"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import SignupForm from "./signupForm";
import VerifyOtpForm from "./verifyOtpForm";

export default function SignupFlow() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [step, setStep] = useState<"register" | "otp">("register");

  return (
    <>
      <div hidden={step !== "register"}>
        <SignupForm
          onRegister={async (data) => {
            
            setPhone(data.phone);
            setStep("otp");
          }}
        />
      </div>

      {step === "otp" && (
        <VerifyOtpForm
          phone={phone}
          onEdit={() => setStep("register")}
          onResend={async () => {
            // TODO: await your resend OTP API
          }}
          onVerify={async (code) => {
            // TODO: await your verify API with { phone, code }
            router.replace("/login");
          }}
        />
      )}
    </>
  );
}