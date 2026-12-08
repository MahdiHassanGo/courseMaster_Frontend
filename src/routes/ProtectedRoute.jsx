import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getToken, clearToken } from "../utils/auth";
import { getMe } from "../services/auth.api";

export default function ProtectedRoute({ children, requireAdmin = false }) {
  const token = getToken();
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;

    if (!token) {
      setStatus("unauthenticated");
      return () => {
        active = false;
      };
    }

    setStatus("loading");
    getMe()
      .then((response) => {
        if (!active) return;
        const isAdmin = response.data?.role === "admin";
        setStatus(requireAdmin && !isAdmin ? "forbidden" : "authenticated");
      })
      .catch(() => {
        clearToken();
        if (active) setStatus("unauthenticated");
      });

    return () => {
      active = false;
    };
  }, [token, requireAdmin]);

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (status === "forbidden") {
    return <Navigate to="/student" replace />;
  }

  if (status !== "authenticated") {
    return <Navigate to="/login" replace />;
  }

  return children;
}
