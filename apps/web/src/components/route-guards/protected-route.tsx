// Packages
import { type JSX } from "react";
import { Navigate } from "react-router-dom";

// Loacal Modules
import { useSessionStore } from "@/hooks/use-session-store";

export const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { session, loading } = useSessionStore();

  if (loading) return null;

  if (!session) {
    return <Navigate to="/auth/sign-in" replace />;
  }

  return children;
};
