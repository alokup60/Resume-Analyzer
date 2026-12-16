import { GoogleLogin } from "@react-oauth/google";
import { authApi, type AuthUser } from "./authApi.ts";

interface GoogleAuthButtonProps {
  onSuccess?: (user: AuthUser) => void;
  onError?: (message: string) => void;
}

export function GoogleAuthButton({
  onSuccess,
  onError,
}: GoogleAuthButtonProps) {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined;

  if (!clientId) {
    return (
      <button
        type="button"
        onClick={() =>
          onError?.("Google Sign-In is not configured (missing VITE_GOOGLE_CLIENT_ID).")
        }
        className="flex items-center justify-center gap-2.5 rounded-full border border-(--border-subtle) bg-surface px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-surface-raised focus:outline-none focus:ring-2 focus:ring-brand-primary/20 lg:rounded-xl"
      >
        <span>Google</span>
      </button>
    );
  }

  return (
    <div className="flex items-center justify-center overflow-hidden rounded-full lg:rounded-xl">
      <GoogleLogin
        onSuccess={async (credentialResponse) => {
          if (!credentialResponse.credential) {
            onError?.("Google Sign-In failed to return a token.");
            return;
          }
          try {
            const { user } = await authApi.googleLogin(
              credentialResponse.credential,
            );
            onSuccess?.(user);
          } catch (err) {
            onError?.(
              err instanceof Error ? err.message : "Google Sign-In failed.",
            );
          }
        }}
        onError={() => onError?.("Google Sign-In was cancelled or failed.")}
        useOneTap={false}
      />
    </div>
  );
}
