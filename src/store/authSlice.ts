import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { getCurrentUser, setCurrentUser, AuthState, User, setAuthToken } from './authHelpers';
import signUpThunk from './signUp';
import signInThunk, { SignInResult } from './signIn';



// `signUpThunk` and `signInThunk` are implemented in separate modules.

export const signOutThunk = createAsyncThunk('auth/signOut', async () => {
  setCurrentUser(null);
  setAuthToken(null);
  return null;
});

const initialState: AuthState = {
  user: getCurrentUser(),
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
  setAuthUser: (state, action: PayloadAction<User>) => {
    state.user = action.payload;
  },
},

  extraReducers: (builder) => {
    builder
      .addCase(signUpThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signUpThunk.fulfilled, (state, action: PayloadAction<User>) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(signUpThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message || 'Sign up failed';
      })
      .addCase(signInThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signInThunk.fulfilled, (state, action: PayloadAction<SignInResult>) => {
        state.loading = false;
        const payload = action.payload;
        // If two-factor is required, do NOT mark user as authenticated
        if (payload.twoFactorRequired) {
          state.user = null;
        } else if (payload.user) {
          state.user = payload.user as User;
        }
      })
      .addCase(signInThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message || 'Sign in failed';
      })
      .addCase(signOutThunk.fulfilled, (state) => {
        state.user = null;
      });
  },
});

export const { setAuthUser } = authSlice.actions;
export default authSlice.reducer;

export { signUpThunk as signUp, signInThunk as signIn, signOutThunk as signOut };
