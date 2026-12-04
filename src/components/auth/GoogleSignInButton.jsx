import { GoogleLogin } from "@react-oauth/google";
import { config } from "../../lib/config.js";
import { useTheme } from "../../hooks/useTheme.js";

export function GoogleSignInButton({ onCredential, onError }) {
  const { scheme } = useTheme();
  if (!config.googleClientId) return null;
  return (
    // Google's iframe page is light; a dark page colour-scheme makes the browser paint the iframe backdrop white
    // (visible around the button corners). Matching the iframe's scheme keeps the backdrop transparent.
    <div className="flex justify-center [&_iframe]:scheme-light">
      <GoogleLogin
        text="continue_with"
        shape="rectangular"
        size="large"
        width={320}
        theme={scheme === "dark" ? "filled_black" : "outline"}
        onSuccess={({ credential }) => {
          if (credential) onCredential(credential);
          else onError?.();
        }}
        onError={() => onError?.()}
      />
    </div>
  );
}
