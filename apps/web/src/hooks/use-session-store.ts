import { create } from "zustand";

// Local modules
import { authClient } from "@/lib/auth-client";
import type { LoggedInUserType, SessionType } from "@/types";

type SessionState = {
  user_data: LoggedInUserType | null;
  session: SessionType | null;
  loading: boolean;
  error: string | null;
  fetchSession: () => Promise<void>;
  clearSession: () => void;
};

export const useSessionStore = create<SessionState>()((set) => ({
  user_data: null,
  session: null,
  loading: true,
  error: null,

  fetchSession: async () => {
    set({ loading: true, error: null });

    try {
      const { data, error } = await authClient.getSession({
        query: {},
      });

      if (error) {
        set({
          user_data: null,
          session: null,
          loading: false,
          error: error.message,
        });
        return;
      }

      set({
        user_data: data?.user ?? null,
        session: data?.session ?? null,
        loading: false,
        error: null,
      });
    } catch (error: unknown) {
      set({
        user_data: null,
        session: null,
        loading: false,
        error:
          error instanceof Error ? error.message : "Failed to fetch session.",
      });
    }
  },

  clearSession: () => {
    set({
      user_data: null,
      session: null,
      loading: false,
      error: null,
    });
  },
}));
