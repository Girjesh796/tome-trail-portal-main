import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const useAdminAuth = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check for demo admin session
    const isDemoAdmin = localStorage.getItem("demo_admin") === "true";
    
    if (isDemoAdmin) {
      setIsAdmin(true);
      setLoading(false);
    } else {
      setIsAdmin(false);
      setLoading(false);
      navigate("/admin-login");
    }
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("demo_admin");
    navigate("/admin-login");
  };

  return { isAdmin, loading, logout };
};
