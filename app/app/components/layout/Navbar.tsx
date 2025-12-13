"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/app/lib/utils";
import { Menu, Search, Bell, Settings, Command } from "lucide-react";
import { useState } from "react";
import { WalletButton } from "../wallet/WalletButton";
import { WalletSidebar } from "../wallet/WalletSidebar";
import { SearchModal } from "../modals/SearchModal";
import { SettingsModal } from "../modals/SettingsModal";
import { NotificationPopover } from "./NotificationPopover";

export function Navbar() {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const navItems = [
    { name: "lend", href: "/" },
    { name: "stake", href: "/stake" },
    { name: "looper", href: "/looper" },
    { name: "points", href: "/points" },
    { name: "portfolio", href: "/portfolio" }, 
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-background border-b border-white/5">
        <div className="flex h-[64px] items-center justify-between px-6">
          <div className="flex items-center gap-10 h-full">
            <Link href="/" className="flex items-center gap-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-foreground">
                <path d="M4 20V10L12 4L20 10V20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M9 16V12L12 10L15 12V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>

            <nav className="hidden md:flex items-center gap-8 h-full">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "text-[14px] font-medium transition-colors hover:text-foreground h-full flex items-center px-1",
                    pathname === item.href
                      ? "text-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  <span className={cn(
                    "relative",
                    pathname === item.href && "after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-[#DCE85D]",
                    "before:absolute before:-bottom-1 before:left-0 before:w-full before:h-[2px] before:bg-white/20 before:scale-x-0 hover:before:scale-x-100 before:transition-transform before:duration-300 before:ease-out",
                    pathname === item.href && "before:hidden"
                  )}>
                    {item.name}
                  </span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
              
              <div 
                onClick={() => setIsSearchOpen(true)}
                className="hidden lg:flex items-center gap-2 bg-[#1f1f22] border border-white/10 rounded-md px-3 py-1.5 w-[200px] group focus-within:border-white/20 transition-colors cursor-pointer hover:bg-[#27272a]"
              >
                  <Search className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                  <span className="text-xs text-muted-foreground flex-1">Search pools...</span>
                  <span className="text-[10px] text-muted-foreground/50 border border-white/10 px-1 rounded flex items-center gap-0.5">
                      <Command className="w-2.5 h-2.5" /> K
                  </span>
              </div>

              <div className="h-6 w-[1px] bg-white/10 hidden md:block mx-1"></div>

              <div className="hidden md:flex items-center gap-4 relative">
                  <button 
                    onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                    className={cn(
                        "text-muted-foreground hover:text-foreground transition-colors rounded-lg",
                        isNotificationOpen && "text-foreground"
                    )}
                  >
                      <Bell className="w-5 h-5" />
                  </button>
                  {isNotificationOpen && <NotificationPopover />}
                  
                  <button 
                    onClick={() => setIsSettingsOpen(true)}
                    className="text-muted-foreground hover:text-foreground transition-colors rounded-lg"
                  >
                      <Settings className="w-5 h-5" />
                  </button>
              </div>

             <WalletButton onOpenSidebar={() => setIsSidebarOpen(true)} />
            
             <button className="md:hidden p-2 text-muted-foreground hover:text-foreground">
               <Menu className="h-6 w-6" />
             </button>
          </div>
        </div>
      </header>

      <WalletSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </>
  );
}
