import type { ReactNode } from "react";
import React from "react";
import type { Theme, User } from "@/types";
import { View } from "@/types";

import ProgramsView from "@/components/ProgramViews";
import SettingsView from "@/components/SettingsView";
import ActiveMembersView from "@/components/ActiveMembersView";
import DataReviewView from "@/components/DataReviewView";
import DashboardView from "@/components/DashboardView";

export function renderActiveView(params: {
  activeView: View;
  currentUser: User | null;
  theme: Theme;
  onToggleTheme: () => void;
}): ReactNode {
  const { activeView, currentUser, theme, onToggleTheme } = params;

  if (!currentUser) return null;

  switch (activeView) {
    case View.DASHBOARD:
      return <DashboardView user={currentUser} />;
    case View.DATA_REVIEW:
      return <DataReviewView user={currentUser} />;
    case View.PROGRAMS:
      return <ProgramsView />;
    case View.MEMBERS:
      return <ActiveMembersView user={currentUser} />;
    case View.SETTINGS:
      return (
        <SettingsView
          theme={theme}
          onToggleTheme={onToggleTheme}
          user={currentUser}
        />
      );
    default:
      return (
        <div className="text-slate-500 text-center py-20">
          Work in progress...
        </div>
      );
  }
}
