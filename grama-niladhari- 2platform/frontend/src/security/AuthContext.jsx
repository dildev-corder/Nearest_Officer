import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axiosClient.js";

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("gn_auth");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser(parsed);
        localStorage.setItem("gn_jwt", parsed.token);
      } catch {
        localStorage.removeItem("gn_auth");
        localStorage.removeItem("gn_jwt");
      }
    }
    setIsLoading(false);
  }, []);

  const handleAuthResponse = (data) => {
    const authUser = {
      token: data.token,
      userId: data.userId,
      email: data.email,
      role: data.role,
      nic: data.nic,
      phone: data.phone,
      address: data.address,
    };
    setUser(authUser);
    localStorage.setItem("gn_auth", JSON.stringify(authUser));
    localStorage.setItem("gn_jwt", authUser.token);
  };

  const login = async (email, password) => {
    const res = await api.post("/api/auth/login", { email, password });
    handleAuthResponse(res.data);
  };

  const registerCitizen = async (payload) => {
    try {
      const res = await api.post("/api/auth/register", payload);
      handleAuthResponse(res.data);
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("gn_auth");
    localStorage.removeItem("gn_jwt");
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, registerCitizen, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
