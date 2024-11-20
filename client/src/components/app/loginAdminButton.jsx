import { useEffect, useState } from "react";

export function LoginAdminButton() {
  const client_id =
    "58968293440-1er0bd3gnfcopb1vjcp3ch0f71p2ul3e.apps.googleusercontent.com";
  const discoveryEndpoint =
    "https://accounts.google.com/.well-known/openid-configuration";
  const [authorizationUrl, setAuthorizationUrl] = useState();

  async function createAuthorizationUrl() {
    const configuration = await fetch(discoveryEndpoint);
    const { authorization_endpoint } = await configuration.json();
    const parameters = {
      response_type: "token",
      scope: "profile email",
      redirect_uri: window.location.origin + "/login/entraid/callback",
      client_id,
    };
    setAuthorizationUrl(
      `${authorization_endpoint}?${new URLSearchParams(parameters)}`,
    );
  }

  useEffect(() => {
    createAuthorizationUrl();
  });

  return authorizationUrl ? (
    <a href={authorizationUrl}>Log in as admin</a>
  ) : null;
}
