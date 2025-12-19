import { ReactNode } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/store";
import {
  signUp as signUpThunk,
  signIn as signInThunk,
  signOut as signOutThunk,
  
} from "@/store/authSlice";
import { User } from "@/store/authHelpers";
import type { SignInResult } from "@/store/signIn";

interface AuthContextType {
  user: User | null;
  session: null;
  loading: boolean;
  signUp: (email: string, password: string, firstName: string, lastName: string, confirmPassword: string, phone: number) => Promise<User>;
  signIn: (email: string, password: string) => Promise<SignInResult>;
  signOut: () => Promise<void>;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function useAuth(): AuthContextType {
  const dispatch = useDispatch<AppDispatch>();
  const { user, loading } = useSelector((s: RootState) => s.auth);

  const signUp = async (
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    confirmPassword: string,
    phone: number
  ): Promise<User> => {
    return await dispatch(
      signUpThunk({ email, password, firstName, lastName, confirmPassword, phone })
    ).unwrap(); 
  };

  const signIn = async (
    email: string,
    password: string
  ): Promise<SignInResult> => {
    return await dispatch(
      signInThunk({ email, password })
    ).unwrap(); 
    
  };

  const signOut = async (): Promise<void> => {
    await dispatch(signOutThunk());
  };

  return {
    user,
    session: null,
    loading,
    signUp,
    signIn,
    signOut,
  };
}
