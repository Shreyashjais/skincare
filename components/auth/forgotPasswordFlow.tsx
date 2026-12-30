"use client";

import { useState } from "react";
import VerifyOtpForm from "./verifyOtpForm";
import ChangePasswordForm from "./changePasswordForm";
import ForgotPasswordForm from "./forgotPasswordForm";


export default function ForgotPasswordFlow() {
  const [step, setStep] = useState<"phone" | "otp" | "password">("phone");
  const [phone, setPhone] = useState("");
  const [resetToken, setResetToken] = useState("");

 if (step === "otp") {
  return (
    <VerifyOtpForm
      phone={phone}
      onEdit={() => setStep("phone")}
      onResend={async () => {
        // TODO: await your resend OTP API
      }}
      onVerify={async (code) => {
        // TODO: await your verify API and use the token it returns
        setResetToken("token-from-api");
        setStep("password");
      }}
    />
  );
}

  if (step === "password") {
    return <ChangePasswordForm resetToken={resetToken} />;
  }

  return (
    <ForgotPasswordForm
      defaultPhone={phone}
      onSent={(number) => {
        setPhone(number);
        setStep("otp");
      }}
    />
  );
}