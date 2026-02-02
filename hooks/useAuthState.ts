import { useCallback, useState } from "react";
import type { User } from "@/types";

export function useAuthState() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const login = useCallback((user: User) => {
    setCurrentUser(user);
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  return {
    currentUser,
    login,
    logout,
  };
}
