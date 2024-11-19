import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export function LoginCallback() {
  const navigate = useNavigate();
  const responseValues = Object.fromEntries(
    new URLSearchParams(window.location.hash.substring(1)).entries(),
  );
  const { access_token } = responseValues;

  async function establishSession() {
    const res = await fetch("/api/login", {
      method: "POST",
      body: JSON.stringify({ access_token }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (res.ok) {
      navigate("/main/user");
    }
  }

  useEffect(() => {
    establishSession();
  }, [access_token]);

  return (
    <>
      <div>Please wait while we log you in</div>
      <pre>{access_token}</pre>
    </>
  );
}
