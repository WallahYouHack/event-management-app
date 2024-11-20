import { useEffect, useState } from "react";

export function LoginUserButton({ provider, children }) {
  return (
    <div>
      <a href={`/api/login/${provider}/start`}>{children}</a>
    </div>
  );
}
