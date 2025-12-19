import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  User,
  StoredUser,
  readStoredUsers,
  writeStoredUsers,
  setCurrentUser,
} from "./authHelpers";

export const signUpThunk = createAsyncThunk<
  User,
  { email: string; password: string;  firstName: string; lastName: string ; confirmPassword: string , phone: number }
>(
  "auth/signUp",
  async ({ email, password, firstName, lastName, confirmPassword, phone }, { rejectWithValue }) => {
    const API_BASE_RAW =
      import.meta.env.VITE_API_BASE_URL ||
      import.meta.env.VITE_BASE_URL ||
      "";

    const API_BASE = API_BASE_RAW.replace(/\/+$/, "");
    const signupUrl = API_BASE
      ? API_BASE.endsWith("/api")
        ? `${API_BASE}/signup`
        : `${API_BASE}/api/signup`
      : "";

    try {
     
      if (!signupUrl) throw new Error("NO_API");

      const res = await fetch(signupUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          firstName: firstName,
          lastName: lastName,
          confirmPassword,
          phone
        }),
      });

      let data: any = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      
      if (!res.ok || data.success === false) {
        throw new Error(data.message || "Signup failed");
      }

      // Normalize payload from different API shapes: { data: { user... } }, { user: {...} }, or direct fields
      const payload = data.data ?? data.user ?? data ?? {};

      const extractedId = payload.userId ?? payload.id ?? payload._id ?? payload.uid ?? payload.userId ?? payload.user?.id ?? payload.user?.userId;
      const extractedEmail = payload.email ?? payload.user?.email ?? data.email ?? email;
      const extractedFirstName = payload.firstName ?? payload.first_name ?? payload.user?.firstName ?? payload.user?.first_name;
      const extractedLastName = payload.lastName ?? payload.last_name ?? payload.user?.lastName ?? payload.user?.last_name;

      const userId = extractedId ?? (typeof crypto !== 'undefined' && (crypto as any).randomUUID ? (crypto as any).randomUUID() : Date.now().toString());

      const user: User = {
        userId,
        email: extractedEmail ?? email,
        firstName: extractedFirstName,
        lastName: extractedLastName,
        user_metadata: undefined
      };

      setCurrentUser(user);
      return user;

    } catch (err: any) {
   
      if (err.message !== "NO_API" && err.message !== "Failed to fetch") {
        return rejectWithValue(err.message);
      }

    
      const users = readStoredUsers();
      if (users.find((u) => u.email === email)) {
        return rejectWithValue("Already registered");
      }

      const userId = crypto.randomUUID?.() ?? Date.now().toString();
      const newUser: StoredUser = {
        userId,
        email,
        password,
        firstName: firstName,
        lastName: lastName,
        user_metadata: undefined
      };

      users.push(newUser);
      writeStoredUsers(users);

      const publicUser: User = {
        userId, email, firstName: firstName, lastName: lastName,
        user_metadata: undefined
      };
      setCurrentUser(publicUser);
      return publicUser;
    }
  }
);

export default signUpThunk;
