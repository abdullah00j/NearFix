import { ShieldCheck } from "lucide-react";
import { useState } from "react";
import { signInWithGoogle } from "@/data/userServices";

const AuthSection = () => {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const handleGoogleLogin = async () => {
    if (busy) return;
    setBusy(true);
    setMessage("");
    try {
      await signInWithGoogle();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Sign-in failed. Try again.",
      );
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      <section className="relative flex min-h-screen flex-col bg-background">
        {/* Mobile brand */}
        <div className="absolute left-6 top-6 flex items-center gap-1 md:hidden">
          <div className="grid h-9 w-9 place-items-center ">
            <img src="/logo.png" alt="" />
          </div>
          <span className="text-[17px] font-bold tracking-[-0.02em] text-black">
            Near
            <span className="text-primary">Fix</span>
          </span>
        </div>
        {/* Auth content */}
        <div className="m-auto w-full max-w-[390px] px-6 py-24 sm:px-8 md:px-0">
          {/* Heading */}
          <div className="text-center font-sans">
            <h1 className="text-3xl font-bold tracking-[-0.03em] text-text sm:text-4xl">
              Welcome to Near
              <span className="text-primary">Fix</span>
            </h1>
            <p className="mt-3 text-sm text-slate-500">
              Sign in to continue to your account
            </p>
          </div>
          {/* Auth methods */}
          <div className="mt-9">
            <button
              disabled={busy}
              onClick={() => void handleGoogleLogin()}
              className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-line bg-[var(--panel)] text-[var(--text)] disabled:opacity-50"
            >
              <img src="/google.svg.webp" alt="" className="size-7" />
              {busy ? "Signing in…" : "Continue with Google"}
            </button>
            {message && (
              <p role="alert" className="mt-3 text-sm text-red-600">
                {message}
              </p>
            )}
            <p className="mt-4 text-center text-xs text-[var(--muted)]">
              Phone OTP is not enabled on the shared Cognito backend. Use Google
              sign-in.
            </p>
            {/* Security */}
            <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-slate-400">
              <ShieldCheck size={13} /> Secure authentication
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="flex items-center justify-between px-6 pb-6 text-[10px] text-slate-400 sm:px-8 md:px-10">
          <span>© 2026 NearFix</span>
          <div className="flex items-center gap-5">
            <button className="transition hover:text-slate-700">
              Help center
            </button>
            <button className="transition hover:text-slate-700">Privacy</button>
          </div>
        </footer>
      </section>
    </>
  );
};

export default AuthSection;
