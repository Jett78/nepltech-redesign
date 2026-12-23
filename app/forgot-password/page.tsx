"use client";
import { AuthService } from "@/services/auth-service";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const inputClass =
  "w-full rounded-md border border-zinc-300 bg-white p-3 text-sm outline-none focus:border-secondarymain focus:ring-1 focus:ring-secondarymain/30";

function ForgotPasswordForm() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const linkEmail = searchParams.get("email");
    const linkOtp = searchParams.get("otp");
    if (linkEmail) setEmail(linkEmail);
    if (linkOtp) {
      setOtp(linkOtp);
      setStep(2);
    }
  }, [searchParams]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => setCooldown((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cooldown > 0) return;
    setLoading(true);
    try {
      const res = await AuthService.sendForgotPasswordLink(email.trim());
      if (res.success) {
        toast.success("Reset code sent — check your email");
        setStep(2);
        setCooldown(60);
      } else {
        toast.error(res.message || "Something went wrong");
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await AuthService.changeForgotPassword({
        email: email.trim(),
        otp: otp.trim(),
        newPassword,
      });
      if (res.success) {
        setDone(true);
        toast.success("Password reset successful");
      } else {
        toast.error(res.message || "Invalid or expired code");
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Invalid or expired code"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f6f7fb] p-4">
      <Toaster position="bottom-right" />
      <div className="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-8">
        <div className="mb-6 text-center">
          <p className="text-lg font-extrabold text-[#0B2E5C]">
            Nepal Tech Innovations
          </p>
          <h1 className="mt-2 text-2xl font-extrabold text-gray-800">
            Forgot Password
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            {done
              ? "Your password has been reset."
              : step === 1
                ? "Enter your account email and we'll send a reset code."
                : "Enter the 6-digit code from your email and set a new password."}
          </p>
        </div>

        {done ? (
          <Link
            href="/admin"
            className="block rounded-md bg-secondarymain px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-primarymain"
          >
            Back to Sign In
          </Link>
        ) : step === 1 ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                className={inputClass}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading || cooldown > 0}
              className="w-full rounded-md bg-secondarymain px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-primarymain disabled:opacity-50"
            >
              {loading
                ? "Sending…"
                : cooldown > 0
                  ? `Send again in ${cooldown}s`
                  : "Send Reset Code"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleReset} className="space-y-4">
            <div>
              <label htmlFor="otp" className="mb-1.5 block text-sm font-medium text-gray-700">
                Reset Code
              </label>
              <input
                id="otp"
                inputMode="numeric"
                className={`${inputClass} text-center text-lg font-bold tracking-[0.3em]`}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                maxLength={6}
              />
            </div>
            <div>
              <label htmlFor="newPassword" className="mb-1.5 block text-sm font-medium text-gray-700">
                New Password
              </label>
              <input
                type="password"
                id="newPassword"
                className={inputClass}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-md bg-secondarymain px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-primarymain disabled:opacity-50"
            >
              {loading ? "Resetting…" : "Reset Password"}
            </button>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-full text-center text-sm font-medium text-secondarymain hover:text-primarymain"
            >
              Resend code
            </button>
          </form>
        )}

        {!done && (
          <p className="mt-6 text-center text-sm text-zinc-500">
            Remember your password?{" "}
            <Link href="/admin" className="font-semibold text-secondarymain hover:text-primarymain">
              Sign in
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}

export default function ForgotPassword() {
  return (
    <Suspense>
      <ForgotPasswordForm />
    </Suspense>
  );
}
