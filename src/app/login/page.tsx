"use client";

import DesktopLoginView from "./_components/DesktopLoginView";
import MobileLoginView from "./_components/MobileLoginView";
import useGoogleSignIn from "./_hook/useGoogleSignIn";

export default function LoginPage() {
  const { handleGoogleLogin, isAuthenticated, user, clientIdConfigured } =
    useGoogleSignIn();

  return (
    <main className="min-h-svh bg-white lg:flex lg:min-h-screen lg:items-center lg:bg-[#f3f6f6] lg:px-6 lg:py-12">
      <MobileLoginView
        isAuthenticated={isAuthenticated}
        onGoogleLogin={handleGoogleLogin}
      />
      <DesktopLoginView
        isAuthenticated={isAuthenticated}
        user={user}
        clientIdConfigured={clientIdConfigured}
        onGoogleLogin={handleGoogleLogin}
      />
    </main>
  );
}
