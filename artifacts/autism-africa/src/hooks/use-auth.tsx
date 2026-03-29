import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { useGetMe, useLoginUser, useRegisterUser, useLogoutUser } from '@workspace/api-client-react';
import type { LoginRequest, RegisterRequest, User } from '@workspace/api-client-react';
import { useToast } from '@/hooks/use-toast';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (data: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(localStorage.getItem('auth_token'));
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const { data: user, isLoading, refetch } = useGetMe({
    query: {
      enabled: !!token,
      retry: false,
    }
  });

  const loginMutation = useLoginUser();
  const registerMutation = useRegisterUser();
  const logoutMutation = useLogoutUser();

  const login = async (data: LoginRequest) => {
    try {
      const res = await loginMutation.mutateAsync({ data });
      localStorage.setItem('auth_token', res.token);
      setToken(res.token);
      await refetch();
      toast({ title: "Welcome back!", description: "Successfully logged in." });
      setLocation('/dashboard');
    } catch (error: any) {
      toast({ 
        title: "Login failed", 
        description: error?.message || "Invalid credentials", 
        variant: "destructive" 
      });
      throw error;
    }
  };

  const register = async (data: RegisterRequest) => {
    try {
      const res = await registerMutation.mutateAsync({ data });
      localStorage.setItem('auth_token', res.token);
      setToken(res.token);
      await refetch();
      toast({ title: "Welcome to Autism Africa!", description: "Your account has been created." });
      setLocation('/dashboard');
    } catch (error: any) {
      toast({ 
        title: "Registration failed", 
        description: error?.message || "Something went wrong", 
        variant: "destructive" 
      });
      throw error;
    }
  };

  const logout = async () => {
    try {
      if (token) {
        await logoutMutation.mutateAsync();
      }
    } catch (e) {
      // Ignore errors on logout
    } finally {
      localStorage.removeItem('auth_token');
      setToken(null);
      toast({ title: "Logged out", description: "You have been logged out successfully." });
      setLocation('/');
    }
  };

  return (
    <AuthContext.Provider value={{ user: user || null, token, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
