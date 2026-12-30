"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Pencil } from "lucide-react";

export default function VerifyOtpForm({
  phone,
  onEdit,
  onVerify,
  onResend,
}: {
  phone: string;
  onEdit: () => void;
  onVerify: (code: string) => Promise<void>;
  onResend: () => Promise<void>;
}) {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [seconds, setSeconds] = useState(60);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (seconds === 0) return;
    const timer = setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  // Handles typing, pasting and SMS autofill
  const handleChange = (index: number, value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 4 - index);
    const next = [...otp];

    if (!digits) next[index] = "";
    else digits.split("").forEach((digit, i) => (next[index + i] = digit));

    setOtp(next);
    setError("");
    if (digits) inputs.current[Math.min(index + digits.length, 3)]?.focus();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const code = otp.join("");

    if (code.length !== 4) {
      setError("Please enter the 4-digit code.");
      return;
    }

    setLoading(true);
    try {
      await onVerify(code);
    } catch {
      setError("Could not verify the code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      await onResend();
      setError("");
      setSeconds(60);
    } catch {
      setError("Could not resend the code. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1 className="font-display text-2xl text-text sm:text-3xl">
        Verify phone number
      </h1>
      <p className="mt-2 text-sm leading-6 text-secondary">
        OTP sent to +91 {phone}
        <button
          type="button"
          onClick={onEdit}
          className="ml-2 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-primary hover:underline"
        >
          <Pencil size={12} /> Edit number
        </button>
      </p>

      <p className="mt-6 text-xs font-bold text-text">Enter OTP</p>
      <div className="mt-2 flex justify-center gap-3">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(element) => {
              inputs.current[index] = element;
            }}
            value={digit}
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            aria-label={`OTP digit ${index + 1}`}
            aria-invalid={!!error}
            onFocus={(e) => e.target.select()}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !digit) {
                inputs.current[index - 1]?.focus();
              }
            }}
            className="size-12 border border-outline-variant text-center text-lg outline-none focus:border-primary aria-invalid:border-error"
          />
        ))}
      </div>
      {error && (
        <p role="alert" className="mt-1 text-center text-xs text-error">
          {error}
        </p>
      )}

      <p className="mt-4 text-center text-xs text-secondary">
        {seconds > 0 ? (
          `Resend OTP in ${seconds}s`
        ) : (
          <button
            type="button"
            onClick={handleResend}
            className="cursor-pointer font-semibold text-primary hover:underline"
          >
            Resend OTP
          </button>
        )}
      </p>

      <button
        type="submit"
        disabled={loading}
        className="mt-5 w-full cursor-pointer bg-primary px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Verifying..." : "Verify OTP"}
      </button>
    </form>
  );
}