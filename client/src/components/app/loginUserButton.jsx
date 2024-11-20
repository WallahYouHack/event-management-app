import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export function LoginUserButton({ provider, children }) {
  return (
    <div>
      <a href={`/api/login/${provider}/start`}>{children}</a>
    </div>
  );
}
