"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ClipboardList, Droplets, Globe, LayoutDashboard, LogOut, Menu, PlusCircle, UserCircle, Users } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";
import type { Role } from "@/lib/types";

const NAV: Record<Role, { href: string; label: string; icon: React.ElementType }[]> = {
  donor: [
    { href: "/dashboard", label: "Home", icon: LayoutDashboard },
    { href: "/dashboard/profile", label: "Profile", icon: UserCircle },
    { href: "/dashboard/my-donation-requests", label: "My donation requests", icon: Droplets },
    { href: "/dashboard/create-donation-request", label: "Create request", icon: PlusCircle },
  ],
  volunteer: [
    { href: "/dashboard", label: "Home", icon: LayoutDashboard },
    { href: "/dashboard/profile", label: "Profile", icon: UserCircle },
    { href: "/dashboard/all-blood-donation-request", label: "All requests", icon: ClipboardList },
    { href: "/dashboard/my-donation-requests", label: "My donation requests", icon: Droplets },
    { href: "/dashboard/create-donation-request", label: "Create request", icon: PlusCircle },
  ],
  admin: [
    { href: "/dashboard", label: "Home", icon: LayoutDashboard },
    { href: "/dashboard/profile", label: "Profile", icon: UserCircle },
    { href: "/dashboard/all-users", label: "All users", icon: Users },
    { href: "/dashboard/all-blood-donation-request", label: "All requests", icon: ClipboardList },
    { href: "/dashboard/my-donation-requests", label: "My donation requests", icon: Droplets },
    { href: "/dashboard/create-donation-request", label: "Create request", icon: PlusCircle },
  ],
};

function NavList({ onNavigate }: { onNavigate?: boolean }) {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  if (!user) return null;

  const wrap = (node: React.ReactNode, key: string) => (onNavigate ? <SheetClose asChild key={key}>{node}</SheetClose> : node);

  return (
    <div className="flex h-full flex-col">
      <div className="px-5 py-5"><Logo light /></div>
      <div className="mx-4 mb-4 flex items-center gap-3 rounded-lg bg-white/5 p-3">
        <Avatar className="size-10"><AvatarImage src={user.avatar} alt="" /><AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback></Avatar>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">{user.name}</p>
          <p className="text-xs capitalize text-white/60">{user.role}</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-3" aria-label="Dashboard">
        {NAV[user.role].map(({ href, label, icon: Icon }) => {
          const active = href === "/dashboard" ? pathname === href : pathname.startsWith(href);
          return wrap(
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-white/75 hover:bg-white/10 hover:text-white",
                active && "bg-primary text-white hover:bg-primary"
              )}
            >
              <Icon className="size-4" /> {label}
            </Link>,
            href
          );
        })}
      </nav>
      <div className="space-y-1 border-t border-white/10 p-3">
        {wrap(<Link href="/" className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-white/75 hover:bg-white/10 hover:text-white"><Globe className="size-4" /> Back to site</Link>, "site")}
        <button onClick={() => { logout(); router.push("/"); }} className="flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-white/75 hover:bg-white/10 hover:text-white">
          <LogOut className="size-4" /> Logout
        </button>
      </div>
    </div>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="sticky top-0 hidden h-screen bg-ink lg:block"><NavList /></aside>
      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-card px-4 lg:hidden">
          <Sheet>
            <SheetTrigger asChild><Button variant="outline" size="icon" aria-label="Open menu"><Menu /></Button></SheetTrigger>
            <SheetContent side="left" className="bg-ink text-white">
              <SheetTitle className="sr-only">Dashboard menu</SheetTitle>
              <NavList onNavigate />
            </SheetContent>
          </Sheet>
          <Logo />
          <span className="size-9" />
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
