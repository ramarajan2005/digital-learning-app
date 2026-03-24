import React, { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "student" | "faculty" | null;

interface AuthState {
  isLoggedIn: boolean;
  role: UserRole;
  user: { name: string; email: string; initials: string } | null;
}

interface AuthContextType extends AuthState {
  login: (role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUsers = {
  student: { name: "ramarajan s", email: "ramarajans979@gmail.com", initials: "RS" },
  faculty: { name: "Dr. Sarah Mitchell", email: "s.mitchell@university.edu", initials: "SM" },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthState>({ isLoggedIn: false, role: null, user: null });

  const login = (role: UserRole) => {
    if (role) {
      setAuth({ isLoggedIn: true, role, user: mockUsers[role] });
    }
  };

  const logout = () => {
    setAuth({ isLoggedIn: false, role: null, user: null });
  };

  return (
    <AuthContext.Provider value={{ ...auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
