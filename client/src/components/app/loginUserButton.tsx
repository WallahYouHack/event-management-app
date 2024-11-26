import React from "react";

interface LoginUserButtonProps {
  provider: string;
  children: React.ReactNode;
}

export function LoginUserButton({ provider, children }: LoginUserButtonProps) {
  return (
    <div>
      <a href={`/api/login/${provider}/start`}>{children}</a>
    </div>
  );
}
