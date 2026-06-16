"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, Tags, Inbox, Settings, LogOut, Store, Menu, X, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { logoutAction } from "@/lib/actions/auth";
import { InstallAppButton } from "@/components/site/install-button";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { href: "/admin/reviews", label: "Reviews", icon: MessageSquare },
  { href: "/admin/settings", label: "Settings", icon: Settings }
];

export function AdminSidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Top Navigation Bar */}
      <header className="flex md:hidden items-center justify-between px-6 py-4 border-b border-line bg-paper sticky top-0 z-40 w-full shrink-0">
        <div className="flex flex-col leading-none">
          <p className="font-display text-lg text-ink font-600">Vijay Sharma</p>
          <p className="text-[10px] tracking-wider uppercase text-clay mt-0.5">Admin Portal</p>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 -mr-2 text-ink hover:text-brass transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-[60px] bg-ink/20 backdrop-blur-sm z-30 transition-all">
          <aside className="w-64 bg-paper h-full border-r border-line flex flex-col p-4 animate-in slide-in-from-left duration-250">
            <nav className="flex-1 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      active ? "bg-ink text-paper" : "text-slate hover:bg-mist"
                    )}
                  >
                    <Icon size={18} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-line pt-4 space-y-1">
              <InstallAppButton className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-brass hover:bg-mist transition-colors cursor-pointer" />
              <Link
                href="/"
                target="_blank"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate hover:bg-mist transition-colors"
              >
                <Store size={18} />
                View shop
              </Link>
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-danger hover:bg-mist transition-colors"
                >
                  <LogOut size={18} />
                  Sign out
                </button>
              </form>
            </div>
          </aside>
        </div>
      )}

      {/* Desktop Sidebar (Left-aligned) */}
      <aside className="hidden md:flex w-60 shrink-0 border-r border-line bg-paper min-h-screen flex-col sticky top-0 h-screen">
        <div className="px-6 py-6 border-b border-line">
          <p className="font-display text-lg text-ink leading-none">Vijay Sharma</p>
          <p className="eyebrow mt-1">Admin</p>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active ? "bg-ink text-paper" : "text-slate hover:bg-mist"
                )}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="px-3 py-4 border-t border-line space-y-1">
          <InstallAppButton className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-brass hover:bg-mist transition-colors cursor-pointer" />
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate hover:bg-mist transition-colors"
          >
            <Store size={18} />
            View shop
          </Link>
          <form action={logoutAction}>
            <button
              type="submit"
              className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-danger hover:bg-mist transition-colors"
            >
              <LogOut size={18} />
              Sign out
            </button>
          </form>
        </div>
      </aside>
    </>
  );
}
