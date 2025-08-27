import { useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import authApi from "../api/authApi";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loggedIn, setLoggedIn] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        const data = await authApi.checkAuth();
        setUser(data.user || null);
        setLoggedIn(true);
      } catch {
        setUser(null);
        setLoggedIn(false);
      } finally {
        setLoading(false);
      }
    };
    verifyAuth();
  }, []);

  const logout = async () => {
    await authApi.logout();
    setUser(null);
    setLoggedIn(false);
  };

  return (
    <AuthContext.Provider
      value={{ user, setUser, loggedIn, setLoggedIn, loading, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
