"use client";

import { useState } from "react";
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

/* ────────────────────────────────────────────────────────────────────
   Firebase config — read from environment variables.
   Set these in landing/.env.local (local dev) and in the Vercel
   dashboard (Project → Settings → Environment Variables) for production.
   NEXT_PUBLIC_* values are exposed to the browser by design; the Firebase
   web config is public client config, not a server secret.
──────────────────────────────────────────────────────────────────── */
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
};

// The VS Code extension identity is `${publisher}.${name}` → EthicAiLab.ethicai
const EXTENSION_URI = "vscode://EthicAiLab.ethicai/auth";

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

type Status = "idle" | "signing" | "redirecting" | "error";

export default function VscodeLogin() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [redirectUrl, setRedirectUrl] = useState("");

  function toMessage(err: unknown): string {
    const code =
      err && typeof err === "object" && "code" in err
        ? String((err as { code: unknown }).code)
        : "";
    // Friendlier copy for the cases users actually hit, instead of the raw
    // Firebase error string.
    if (code === "auth/popup-blocked") {
      return "Your browser blocked the sign-in popup. Please allow popups for this site (usually an icon in the address bar) and click “Sign in with Google” again.";
    }
    if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
      return "Sign-in was cancelled. Click “Sign in with Google” to try again.";
    }
    return err && typeof err === "object" && "message" in err
      ? String((err as { message: unknown }).message)
      : "Sign-in failed. Please try again.";
  }

  // Popup-only sign-in. The popup is first-party to the Firebase auth domain
  // and returns the result via postMessage, so it works even when the browser
  // blocks third-party cookies — unlike signInWithRedirect, whose hidden
  // firebaseapp.com iframe gets blocked cross-domain and never completes.
  async function handleSignIn() {
    setStatus("signing");
    setError("");
    try {
      // Must be the first async call after the click to keep the user gesture.
      const cred = await signInWithPopup(auth, googleProvider);
      const token = await cred.user.getIdToken();
      const email = cred.user.email ?? "";

      const url = `${EXTENSION_URI}?token=${encodeURIComponent(token)}&email=${encodeURIComponent(email)}`;
      setRedirectUrl(url);
      setStatus("redirecting");

      // Hand the token back to the VS Code extension via the custom URI scheme.
      window.location.href = url;
    } catch (err: unknown) {
      setError(toMessage(err));
      setStatus("error");
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-[radial-gradient(circle_at_30%_20%,#1e1b4b_0%,#0a0a0f_55%)] text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-10 text-center shadow-[0_24px_70px_-24px_rgba(0,0,0,0.7)]">
        {/* Logo */}
        <div className="mx-auto mb-6 w-14 h-14 rounded-2xl grid place-items-center bg-gradient-to-br from-violet-600 to-violet-700 shadow-lg shadow-violet-600/40">
          <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
            />
          </svg>
        </div>

        <h1 className="text-2xl font-bold tracking-tight mb-1.5">Sign in to EthicAI</h1>
        <p className="text-sm text-zinc-400 leading-relaxed mb-8">
          Authenticate with Google to connect the EthicAI<br />
          extension in VS Code.
        </p>

        {status === "redirecting" ? (
          <RedirectingView url={redirectUrl} />
        ) : (
          <>
            <button
              onClick={handleSignIn}
              disabled={status === "signing"}
              className="w-full flex items-center justify-center gap-3 py-3.5 px-4 rounded-xl bg-white text-gray-800 font-semibold text-[15px] hover:-translate-y-0.5 hover:shadow-xl transition-all disabled:opacity-70 disabled:translate-y-0 disabled:cursor-default"
            >
              {status === "signing" ? (
                <>
                  <Spinner /> Signing in…
                </>
              ) : (
                <>
                  <GoogleIcon /> Sign in with Google
                </>
              )}
            </button>

            {status === "error" && (
              <p className="mt-5 text-sm text-red-300 leading-relaxed bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
                {error}
              </p>
            )}
          </>
        )}

        <p className="mt-8 text-xs text-zinc-600 leading-relaxed">
          Your model data never leaves your machine.<br />
          Only your identity token is shared with the extension.
        </p>
      </div>
    </main>
  );
}

function RedirectingView({ url }: { url: string }) {
  return (
    <div>
      <div className="flex items-center justify-center gap-2.5 text-violet-300 text-sm font-medium mb-5">
        <Spinner />
        Returning you to VS Code…
      </div>
      <p className="text-xs text-zinc-500 leading-relaxed mb-4">
        If VS Code didn&apos;t open automatically, click the button below.
      </p>
      <a
        href={url}
        className="inline-flex items-center justify-center w-full py-3 px-4 rounded-xl border border-violet-500/40 text-violet-200 font-medium text-sm hover:bg-violet-500/10 transition-colors"
      >
        Open VS Code
      </a>
    </div>
  );
}

function Spinner() {
  return (
    <span className="inline-block w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
  );
}

function GoogleIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}
