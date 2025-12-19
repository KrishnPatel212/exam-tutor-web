// Supabase integration removed — safe no-op stub.
// Keep this file so any remaining imports do not break at runtime.
// Use the Redux-based auth instead: `src/store/authSlice.ts`.

function noopPromise<T>(value: T): Promise<T> {
  return Promise.resolve(value);
}

export const supabase = {
  auth: {
    onAuthStateChange(cb: (...args: any[]) => void) {
      // No-op subscription. Callbacks won't be invoked.
      return { data: { subscription: { unsubscribe: () => {} } } } as any;
    },
    getSession() {
      return noopPromise({ data: { session: null } });
    },
    signUp() {
      return noopPromise({ data: null, error: null });
    },
    signInWithPassword() {
      return noopPromise({ data: null, error: null });
    },
    signOut() {
      return noopPromise({ data: null, error: null });
    },
  },
};