import { nanoid } from "nanoid/non-secure";

const authService = {
  async signInAnonymously() {
    const user = {
      id: nanoid(),
      email: "anonymous@tasktrainer.dev",
      createdAt: new Date().toISOString(),
    };
    // TODO: Replace with Supabase-based auth or Expo AuthSession.
    return { user };
  },
  async signOut() {
    return Promise.resolve();
  },
};

export default authService;
