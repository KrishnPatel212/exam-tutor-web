import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  User,
  readStoredUsers,
  setCurrentUser,
  setAuthToken,
} from "./authHelpers";

export interface SignInResult {
  user: User;
  token?: string;
  twoFactorRequired?: boolean;
}

export const signInThunk = createAsyncThunk<
  SignInResult,
  { email: string; password: string }
>("auth/signIn", async ({ email, password }, { rejectWithValue }) => {
  const API_BASE_RAW =
    import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_BASE_URL || "";

  const API_BASE = API_BASE_RAW.replace(/\/+$/, "");
  const loginUrl = API_BASE
    ? API_BASE.endsWith("/api")
      ? `${API_BASE}/signin`
      : `${API_BASE}/api/signin`
    : "";

  try {
    if (!loginUrl) throw new Error("NO_API");

    const res = await fetch(loginUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(
        data.message || data.error || "Invalid email or password"
      );
    }
    
    // Normalize response shapes
    const payload = data.data ?? data.user ?? data ?? {};

    const twoFactor =
      payload.twoFactorRequired === true || data.twoFactorRequired === true;

    const extractedId =
      payload.userId ??
      payload.id ??
      payload._id ??
      payload.uid ??
      payload.userId ??
      payload.user?.id ??
      payload.user?.userId;
    const user: User = {
      userId: extractedId ??
        (typeof crypto !== "undefined" && (crypto as any).randomUUID
          ? (crypto as any).randomUUID()
          : Date.now().toString()),
      email: payload.email ?? payload.user?.email ?? email,
      firstName: payload.firstName ??
        payload.first_name ??
        payload.user?.firstName ??
        payload.user?.first_name,
      lastName: payload.lastName ??
        payload.last_name ??
        payload.user?.lastName ??
        payload.user?.last_name,
      user_metadata: undefined
    };

    if (twoFactor) {
      return { user, twoFactorRequired: true };
    }

    const token = data.token;
    if (token) setAuthToken(token as string);

    setCurrentUser(user);
    return { user, token };
  } catch (err: any) {
    if (err.message !== "NO_API" && err.message !== "Failed to fetch") {
      return rejectWithValue(err.message);
    }

    const users = readStoredUsers();
    const found = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!found) {
      return rejectWithValue("Invalid email or password");
    }

    const publicUser: User = {
      userId: found.userId,
      email: found.email,
      firstName: found.firstName,
      lastName: found.lastName,
      user_metadata: undefined
    };

    // create a local fake token for dev convenience
    const token = `local-${publicUser.userId}`;
    setAuthToken(token);
    setCurrentUser(publicUser);
    return { user: publicUser, token };
  }
});

export default signInThunk;
