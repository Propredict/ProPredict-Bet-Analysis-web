/**
 * Guest prompt shown between the dashboard banners.
 * Visible only to visitors who are not signed in: a short bilingual line plus a
 * centered pill button that leads to the login / register page.
 * Same pill shape as the "Buy Me a Beer" button, but blue and with a login icon
 * so it reads as sign-in, not as a support link.
 */
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

function LoginIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {/* door frame */}
      <path d="M14.5 3.5H18a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-3.5" />
      {/* arrow going in */}
      <path d="M10 8.5 14 12l-4 3.5" />
      <path d="M14 12H3.5" />
    </svg>
  );
}

export function GuestLoginCta({ className = "" }: { className?: string }) {
  const { user, loading } = useAuth();

  // Keep the slot empty while the session is still being restored, and never
  // show it to signed-in users.
  if (loading || user) return null;

  return (
    <div className={`flex flex-col items-center gap-2.5 ${className}`}>
      <p className="text-center text-base font-extrabold uppercase leading-tight tracking-wide text-foreground sm:text-lg">
        Login / Register to see all predictions
      </p>
      <p className="-mt-1.5 text-center text-sm font-semibold leading-tight text-muted-foreground sm:text-base">
        Prijavi se / Napravi profil da vidiš sve predikcije
      </p>
      <Link
        to="/login"
        aria-label="Login or register to see all predictions / Prijavi se ili napravi profil da vidiš sve predikcije"
        className="btn-login inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-extrabold tracking-wide transition-all duration-200 sm:text-base"
      >
        <LoginIcon className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" />
        <span>Login / Register</span>
      </Link>
    </div>
  );
}

export default GuestLoginCta;
