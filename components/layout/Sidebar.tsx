'use client';

import React from 'react';
import { Home, Settings, BarChart3, MessageCircle, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ActiveTab } from '@/types';

interface SidebarProps {
  sidebarOpen: boolean;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  setChatOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  sidebarOpen,
  activeTab,
  setActiveTab,
  setChatOpen,
}) => {
  return (
    <aside className={`bg-muted/50 border-r border-border transition-all duration-300 ease-in-out ${
      sidebarOpen ? "w-64" : "w-0 md:w-16"
    }`}>
      <nav className="h-full py-4">
        <ul className="space-y-1 px-2">
          <li>
            <Button
              variant={activeTab === "dashboard" ? "secondary" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("dashboard")}
            >
              <Home className="h-5 w-5 mr-3" />
              {sidebarOpen && "Dashboard"}
            </Button>
          </li>
          <li>
            <Button
              variant={activeTab === "parameters" ? "secondary" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("parameters")}
            >
              <Settings className="h-5 w-5 mr-3" />
              {sidebarOpen && "Parameters"}
            </Button>
          </li>
          <li>
            <Button
              variant={activeTab === "results" ? "secondary" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("results")}
            >
              <BarChart3 className="h-5 w-5 mr-3" />
              {sidebarOpen && "Results"}
            </Button>
          </li>
          <li>
            <Button
              variant="ghost"
              className="w-full justify-start"
              onClick={() => setChatOpen(true)}
            >
              <MessageCircle className="h-5 w-5 mr-3" />
              {sidebarOpen && "Chat Assistant"}
            </Button>
          </li>
          <li>
            <Button
              variant={activeTab === "about" ? "secondary" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab("about")}
            >
              <HelpCircle className="h-5 w-5 mr-3" />
              {sidebarOpen && "About"}
            </Button>
          </li>
        </ul>
      </nav>
    </aside>
  );
};