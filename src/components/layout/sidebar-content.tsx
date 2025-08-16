'use client';

import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent as SidebarBody,
  useSidebar,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { 
  LayoutDashboard, 
  Settings, 
  Wallet, 
  BarChart, 
  TrendingUp, 
  CreditCard, 
  PiggyBank, 
  X 
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "../theme-toggle";
import { SheetClose } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function SidebarContent() {
  const pathname = usePathname() || "";
  const { setOpenMobile, isMobile, state } = useSidebar();

  const handleLinkClick = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  };

  const menuItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/investments", icon: TrendingUp, label: "Investments" },
    { href: "/goals", icon: PiggyBank, label: "Savings Goals" },
    { href: "/forecast", icon: BarChart, label: "Forecast & Tools" },
    { href: "/credit-card-health", icon: CreditCard, label: "Credit Health Check" },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <SidebarHeader className="shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wallet
              className={cn(
                "text-primary",
                isMobile ? "w-10 h-10" : "w-8 h-8"
              )}
            />
            <span
              className={cn(
                "text-2xl font-bold text-sidebar-foreground",
                state === "collapsed" && !isMobile && "hidden"
              )}
            >
              FinanceFlow
            </span>
          </div>
          {isMobile && (
            <SheetClose>
              <X className="h-7 w-7" />
            </SheetClose>
          )}
        </div>
      </SidebarHeader>

      {/* Scrollable Menu */}
      <SidebarBody className="flex-1 overflow-y-auto">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                onClick={handleLinkClick}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon
                    className={isMobile ? "w-6 h-6" : "w-5 h-5"}
                  />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarBody>

      {/* Footer */}
      <SidebarFooter className="shrink-0 border-t">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith("/settings")}
              onClick={handleLinkClick}
              tooltip="Settings"
            >
              <Link href="/settings">
                <Settings className={isMobile ? "w-6 h-6" : "w-5 h-5"} />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      {/* Theme Toggle (desktop only) */}
      <div
        className={cn(
          "p-2 hidden md:flex",
          state === "collapsed" && "justify-center"
        )}
      >
        <ThemeToggle />
      </div>
    </div>
  );
}
