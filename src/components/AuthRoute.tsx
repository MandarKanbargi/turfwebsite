"use client";

import { type ReactNode, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { JSX } from "react/jsx-runtime"; // Import JSX to fix the undeclared variable error

interface AuthRouteProps {
  children: ReactNode;
}

export default function AuthRoute({ children }: AuthRouteProps): JSX.Element {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem("authToken");
    const isAuthenticated = Boolean(token);

    if (!isAuthenticated) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  // You can add a loading state here if needed
  const token = localStorage.getItem("authToken");
  const isAuthenticated = Boolean(token);

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Checking authentication...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
