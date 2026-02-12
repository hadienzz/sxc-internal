"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Briefcase,
  Users,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  LogOut,
  Database,
} from "lucide-react";
import { View } from "../types";
import { useAppController } from "@/hooks/useAppController";
import { renderActiveView } from "@/lib/view";
import LoginView from "@/components/LoginView";
import SidebarItem from "@/components/SidebarItem";
import CreateReportModal from "@/components/CreateReportModal";

export default function App() {
  const {
    activeView,
    isMobileMenuOpen,
    currentUser,
    theme,
    toggleTheme,
    handleLogin,
    handleLogout,
    openMobileMenu,
    closeMobileMenu,
    navigate,
    navigateFromMobile,
  } = useAppController();

  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const viewNode = renderActiveView({
    activeView,
    currentUser,
    theme,
    onToggleTheme: toggleTheme,
  });

  if (!currentUser) {
    return <LoginView onLogin={handleLogin} />;
  }

  return (
    <div className={theme}>
      <div className="flex h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 overflow-hidden font-sans transition-colors duration-300">
        {/* Sidebar - Desktop */}
        <aside className="hidden md:flex w-64 flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all z-20">
          <div className="p-6">
            <div className="flex items-center space-x-2 text-brand-500 mb-8">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/20">
                S
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Students<span className="text-blue-500">x</span>CEOs
              </span>
            </div>

            <nav className="flex-1 space-y-1">
              <SidebarItem
                icon={LayoutDashboard}
                label="Dashboard"
                isActive={activeView === View.DASHBOARD}
                onClick={() => navigate(View.DASHBOARD)}
              />

              <SidebarItem
                icon={Database}
                label="Data Review"
                isActive={activeView === View.DATA_REVIEW}
                onClick={() => navigate(View.DATA_REVIEW)}
              />

              <SidebarItem
                icon={Briefcase}
                label="Programs"
                isActive={activeView === View.PROGRAMS}
                onClick={() => navigate(View.PROGRAMS)}
              />

              <SidebarItem
                icon={Users}
                label="Active Members"
                isActive={activeView === View.MEMBERS}
                onClick={() => navigate(View.MEMBERS)}
              />

              <SidebarItem
                icon={Settings}
                label="Settings"
                isActive={activeView === View.SETTINGS}
                onClick={() => navigate(View.SETTINGS)}
              />
            </nav>
          </div>

          <div className="p-6 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center space-x-3 mb-4">
              <img
                src={currentUser.avatar}
                alt="User"
                className="w-10 h-10 rounded-full border-2 border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-600"
              />
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                  {currentUser.name}
                </p>
                <p className="text-xs text-slate-500 truncate capitalize">
                  {currentUser.role}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center text-xs text-slate-500 hover:text-rose-500 transition-colors w-full"
            >
              <LogOut size={14} className="mr-2" /> Sign Out
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-50 dark:bg-slate-900 relative transition-colors duration-300">
          {/* Background Gradients for Vibe */}
          <div className="absolute top-0 left-0 w-full h-96 bg-white dark:bg-slate-900 z-0 pointer-events-none opacity-50"></div>
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-500/5 dark:bg-blue-500/5 rounded-full blur-3xl z-0 pointer-events-none"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/5 dark:bg-indigo-600/5 rounded-full blur-3xl z-0 pointer-events-none"></div>

          {/* Top Header */}
          <header className="flex items-center justify-between px-8 py-5 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-10 sticky top-0">
            <div className="flex items-center md:hidden">
              <button
                onClick={openMobileMenu}
                className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                <Menu size={24} />
              </button>
            </div>

            <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-800/50 rounded-lg px-4 py-2 w-96 border border-slate-200 dark:border-slate-700 focus-within:border-blue-500/50 focus-within:ring-1 focus-within:ring-blue-500/20 transition-all">
              <Search size={18} className="text-slate-400 mr-3" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent border-none outline-none text-sm text-slate-900 dark:text-slate-200 placeholder-slate-400 w-full"
              />
            </div>

            <div className="flex items-center space-x-6">
              <button className="relative text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white dark:border-slate-900"></span>
              </button>
              <div
                className={`px-3 py-1 rounded-full text-xs font-bold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center`}
              >
                {currentUser.name}
              </div>
              <button
                onClick={() => setIsReportModalOpen(true)}
                className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold px-4 py-2 rounded-lg transition-all shadow-[0_0_15px_rgba(37,99,235,0.3)]"
              >
                Create Report
              </button>
            </div>
          </header>

          {/* Content Scroll Area */}
          <div className="flex-1 overflow-y-auto p-8 z-10 scroll-smooth custom-scrollbar">
            <div className="max-w-7xl mx-auto">{viewNode}</div>
          </div>
        </main>

        {/* Mobile Sidebar Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex">
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              onClick={closeMobileMenu}
            ></div>
            <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-6">
              <button
                onClick={closeMobileMenu}
                className="absolute top-4 right-4 text-slate-400"
              >
                <X size={24} />
              </button>

              <div className="flex items-center space-x-2 text-brand-500 mb-8 mt-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                  S
                </div>
                <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Students<span className="text-blue-500">x</span>CEOs
                </span>
              </div>

              <nav className="flex-1 space-y-2">
                <SidebarItem
                  icon={LayoutDashboard}
                  label="Dashboard"
                  isActive={activeView === View.DASHBOARD}
                  onClick={() => navigateFromMobile(View.DASHBOARD)}
                />
                <SidebarItem
                  icon={Database}
                  label="Data Review"
                  isActive={activeView === View.DATA_REVIEW}
                  onClick={() => navigateFromMobile(View.DATA_REVIEW)}
                />
                <SidebarItem
                  icon={Briefcase}
                  label="Programs"
                  isActive={activeView === View.PROGRAMS}
                  onClick={() => navigateFromMobile(View.PROGRAMS)}
                />
                <SidebarItem
                  icon={Users}
                  label="Active Members"
                  isActive={activeView === View.MEMBERS}
                  onClick={() => navigateFromMobile(View.MEMBERS)}
                />
                <SidebarItem
                  icon={Settings}
                  label="Settings"
                  isActive={activeView === View.SETTINGS}
                  onClick={() => navigateFromMobile(View.SETTINGS)}
                />
                <div className="border-t border-slate-200 dark:border-slate-800 pt-4 mt-4">
                  <button
                    onClick={handleLogout}
                    className="flex items-center text-slate-500"
                  >
                    <LogOut size={18} className="mr-3" /> Sign Out
                  </button>
                </div>
              </nav>
            </div>
          </div>
        )}

        {/* Create Report Modal */}
        <CreateReportModal
          isOpen={isReportModalOpen}
          onClose={() => setIsReportModalOpen(false)}
          user={currentUser}
        />
      </div>
    </div>
  );
}
