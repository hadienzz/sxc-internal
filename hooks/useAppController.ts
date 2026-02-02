import { useCallback } from "react";
import type { User } from "@/types";
import { View } from "@/types";
import { useAppNavigation } from "@/hooks/useAppNavigation";
import { useAuthState } from "@/hooks/useAuthState";
import { useThemeState } from "@/hooks/useTheme";

export function useAppController() {
  const auth = useAuthState();
  const nav = useAppNavigation(View.DASHBOARD);
  const theme = useThemeState("dark");

  const handleLogin = useCallback(
    (user: User) => {
      auth.login(user);
      nav.navigate(View.DASHBOARD);
    },
    [auth, nav],
  );

  const handleLogout = useCallback(() => {
    auth.logout();
    nav.navigate(View.DASHBOARD);
  }, [auth, nav]);

  return {
    ...auth,
    ...nav,
    ...theme,
    handleLogin,
    handleLogout,
  };
}
