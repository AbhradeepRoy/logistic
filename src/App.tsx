/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  Zap, 
  History, 
  Settings, 
  Menu, 
  X, 
  AlertTriangle,
  User,
  ShieldCheck,
  Bell
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './utils/cn';
import { ViewType, UserRole, Resource, Request, PriorityLevel } from './types';
import { MOCK_RESOURCES, MOCK_REQUESTS } from './constants';

import OverviewView from './components/dashboard/Overview';
import MapView from './components/map/ResourceMap';
import EngineView from './components/engine/AllocationEngine';

export default function App() {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [role, setRole] = useState<UserRole>('Admin');
  const [isEmergencyMode, setIsEmergencyMode] = useState(false);
  
  const [resources, setResources] = useState<Resource[]>(MOCK_RESOURCES);
  const [requests, setRequests] = useState<Request[]>(MOCK_REQUESTS);
  
  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: '01 DASHBOARD' },
    { id: 'map', icon: MapIcon, label: '02 GEOSPATIAL' },
    { id: 'engine', icon: Zap, label: '03 ENGINE' },
    { id: 'history', icon: History, label: '04 AUDIT' },
    { id: 'settings', icon: Settings, label: '05 SYSTEM' },
  ];

  const toggleEmergencyMode = () => {
    setIsEmergencyMode(!isEmergencyMode);
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <OverviewView resources={resources} requests={requests} />;
      case 'map':
        return <MapView resources={resources} requests={requests} isEmergency={isEmergencyMode} />;
      case 'engine':
        return <EngineView resources={resources} requests={requests} isEmergency={isEmergencyMode} />;
      default:
        return (
          <div className="flex items-center justify-center h-full text-zinc-500 font-serif italic text-2xl">
            Section under revision.
          </div>
        );
    }
  };

  return (
    <div className={cn(
      "h-screen w-screen transition-colors duration-700 bg-editorial-bg text-editorial-ink flex",
      isEmergencyMode && "ring-[12px] ring-editorial-accent/20 inset-ring-editorial-accent/10"
    )}>
      {/* Rail Navigation */}
      <nav className="w-20 border-r border-editorial-border flex flex-col items-center py-10 justify-between z-50">
        <div className="flex flex-col items-center gap-12">
          <div className="w-10 h-10 bg-editorial-accent flex items-center justify-center">
            <Zap className="w-6 h-6 text-black" fill="currentColor" />
          </div>
          <div className="rail-text whitespace-nowrap rotate-180 [writing-mode:vertical-rl] font-mono text-[10px] tracking-[0.3em] text-editorial-dim uppercase">
            NexAlloc Dynamics // {new Date().getFullYear()}
          </div>
        </div>

        <div className="flex flex-col gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as ViewType)}
              className={cn(
                "group relative transition-all",
                activeView === item.id ? "text-editorial-accent" : "text-editorial-dim hover:text-editorial-ink"
              )}
            >
              <item.icon className="w-5 h-5 mb-2" />
              {activeView === item.id && (
                <div className="absolute -right-[41px] top-1/2 -translate-y-1/2 w-1 h-8 bg-editorial-accent" />
              )}
            </button>
          ))}
        </div>

        <div className="mono-label text-[8px] rotate-180 [writing-mode:vertical-rl] opacity-30">
          SECURE_TERMINAL_01
        </div>
      </nav>

      <main className="flex-1 flex flex-col relative overflow-hidden border-r border-editorial-border">
        {/* Editorial Subheader */}
        <header className="h-20 border-b border-editorial-border flex items-center justify-between px-10">
          <div className="flex items-center gap-6">
             <div className="mono-label text-editorial-dim">
                SYSTEM_STABLE // PREDICTIVE_ENABLED
             </div>
          </div>
          
          <div className="flex items-center gap-8 font-mono text-[10px] tracking-widest text-editorial-dim">
             <div className="flex items-center gap-2">
                <div className={cn("w-1.5 h-1.5 rounded-full", isEmergencyMode ? "bg-editorial-accent animate-pulse" : "bg-green-500")} />
                {isEmergencyMode ? "EMERGENCY_STATUS" : "NOMINAL_OPS"}
             </div>
             <div>{new Date().toLocaleTimeString()}</div>
          </div>
        </header>

        {/* The Stage */}
        <div className="flex-1 overflow-auto p-12 scrollbar-hide">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.01 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Editorial Sidebar */}
      <aside className="w-[380px] bg-[#111] flex flex-col">
        <div className="p-8 border-b border-editorial-border">
          <h2 className="font-serif italic text-3xl mb-1 mt-4">Priority Feed</h2>
          <div className="h-1 w-12 bg-editorial-accent mt-4" />
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-8">
           <SidebarEvent 
             time="14:02:11" 
             status="CRITICAL" 
             title="Medical Shortage: Sector 9" 
             meta="AI Suggests: Redirecting 40 units from Buffer A"
           />
           <SidebarEvent 
             time="13:58:45" 
             status="WARNING" 
             title="Logistics Gridlock: Hub 4" 
             meta="Route optimization in progress... (92%)"
           />
           <SidebarEvent 
             time="13:42:19" 
             status="PREDICTIVE" 
             title="Water Demand Spike: South" 
             meta="Forecast: +18% increase over next 4 hours"
           />
           <SidebarEvent 
             time="13:30:02" 
             status="INFO" 
             title="Inventory Sync Complete" 
             meta="All global stores report status: GREEN"
           />
        </div>

        <button
          onClick={toggleEmergencyMode}
          className={cn(
            "p-10 font-black text-xl uppercase tracking-[0.2em] transition-all duration-500",
            isEmergencyMode 
              ? "bg-editorial-ink text-black" 
              : "bg-editorial-accent text-black hover:bg-white"
          )}
        >
          {isEmergencyMode ? "Deactivate Crises" : "Trigger Emergency"}
        </button>
      </aside>
    </div>
  );
}

function SidebarEvent({ time, status, title, meta }: { time: string; status: string; title: string; meta: string }) {
  return (
    <div className="border-b border-editorial-border/30 pb-6 group cursor-pointer">
      <div className="flex justify-between items-center mb-2">
        <span className="font-mono text-[10px] text-editorial-accent tracking-tighter">{time} / {status}</span>
      </div>
      <h4 className="font-bold text-sm text-editorial-ink mb-1 group-hover:text-editorial-accent transition-colors">{title}</h4>
      <p className="text-xs text-editorial-dim leading-relaxed">{meta}</p>
    </div>
  );
}
