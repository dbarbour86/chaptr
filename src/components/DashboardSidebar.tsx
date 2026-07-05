"use client";

import React from "react";
import Link from "next/link";

export type DashboardTab = "overview" | "books" | "collections" | "appearance" | "settings";

interface DashboardSidebarProps {
  activeTab: DashboardTab;
  setActiveTab: (tab: DashboardTab) => void;
  username: string;
}

export default function DashboardSidebar({
  activeTab,
  setActiveTab,
  username,
}: DashboardSidebarProps) {
  const navItems = [
    {
      id: "overview" as DashboardTab,
      label: "Dashboard",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" />
        </svg>
      ),
    },
    {
      id: "books" as DashboardTab,
      label: "Books",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
    },
    {
      id: "collections" as DashboardTab,
      label: "Collections",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
    },
    {
      id: "appearance" as DashboardTab,
      label: "Appearance",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
    },
    {
      id: "settings" as DashboardTab,
      label: "Settings",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 h-screen fixed left-0 top-0 bg-white dark:bg-neutral-950 border-r border-border-light dark:border-border-dark justify-between p-6 z-10 select-none">
        <div>
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-1.5 mb-8 group select-none">
            <span className="font-serif text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
              chaptr
              <span className="text-brand-green group-hover:scale-125 inline-block transition-transform duration-200">.</span>
            </span>
            <span className="bg-neutral-100 dark:bg-neutral-900 border border-border-light/40 dark:border-border-dark/40 text-[9px] text-neutral-450 dark:text-neutral-400 font-bold px-2 py-0.5 rounded-md uppercase tracking-wider scale-85">
              Beta
            </span>
          </Link>

          {/* Navigation */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-xs font-sans font-bold tracking-wide transition-all duration-150 cursor-pointer ${
                    isActive
                      ? "bg-[#2B543A]/10 text-[#2B543A] dark:bg-brand-green/20 dark:text-brand-green"
                      : "text-neutral-500 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900/60 hover:text-neutral-900 dark:hover:text-neutral-100"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Profile View & Back Link */}
        <div className="border-t border-border-light dark:border-border-dark pt-5 space-y-3">
          <Link
            href={`/${username}`}
            target="_blank"
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg border border-border-light dark:border-border-dark text-[10px] font-sans font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 hover:text-[#2B543A] dark:hover:text-brand-green hover:border-[#2B543A]/30 dark:hover:border-brand-green/30 bg-neutral-50/50 dark:bg-neutral-900/10 transition-all"
          >
            <span className="flex items-center space-x-2">
              <svg className="w-3.5 h-3.5 opacity-75" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              <span>View My Page</span>
            </span>
            <span className="text-[9px] text-neutral-400 dark:text-neutral-500 font-normal lowercase tracking-normal">/{username}</span>
          </Link>
          
          <Link
            href="/"
            className="flex items-center space-x-2 text-[10px] uppercase font-bold tracking-wider text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-250 px-4"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
            <span>Back to Landing</span>
          </Link>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar (Polished glass-effect overlay bar) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 border-t border-border-light dark:border-border-dark flex items-center justify-around px-2 z-40 shadow-lg glass-effect select-none pb-safe">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-center cursor-pointer transition-all duration-150 ${
                isActive ? "text-[#2B543A] dark:text-brand-green" : "text-neutral-450 dark:text-neutral-500 hover:text-neutral-650"
              }`}
            >
              <div className={`p-1 rounded-lg ${isActive ? "bg-[#2B543A]/5 dark:bg-brand-green/10" : ""}`}>
                {item.icon}
              </div>
              <span className="text-[8.5px] font-sans font-bold uppercase tracking-wider mt-0.5">
                {item.label}
              </span>
            </button>
          );
        })}
        
        {/* Mobile View My Page Link */}
        <Link
          href={`/${username}`}
          target="_blank"
          className="flex flex-col items-center justify-center flex-1 h-full py-1 text-neutral-455 dark:text-neutral-500 hover:text-[#2B543A] dark:hover:text-brand-green"
          title="View My Page"
        >
          <div className="p-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </div>
          <span className="text-[8.5px] font-sans font-bold uppercase tracking-wider mt-0.5">
            View Page
          </span>
        </Link>
      </nav>
    </>
  );
}
