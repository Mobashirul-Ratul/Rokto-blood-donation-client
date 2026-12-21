'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogIn, HeartHandshake } from 'lucide-react';
import {
  ChevronDown,
  Droplets,
  HandCoins,
  LayoutDashboard,
  LogOut,
  Menu,
  UserCircle,
} from 'lucide-react';
import { Logo } from '@/components/logo';
import { BloodBadge } from '@/components/blood-badge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import { useAuth } from '@/lib/auth-context';
import { cn } from '@/lib/utils';

function MenuIcon({
  children,
  danger = false,
}: {
  children: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <span
      className={cn(
        'flex size-8 shrink-0 items-center justify-center rounded-md transition-colors',
        danger
          ? 'bg-destructive/10 text-destructive'
          : 'bg-muted text-muted-foreground group-focus:bg-primary/10 group-focus:text-primary',
      )}
    >
      {children}
    </span>
  );
}

export function Navbar() {
  const { user, logout, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const links = [
    { href: '/donation-requests', label: 'Donation requests' },
    { href: '/search', label: 'Search donors' },
    ...(user ? [{ href: '/funding', label: 'Funding' }] : []),
  ];

  const onLogout = () => {
    logout();
    router.push('/');
  };

  const itemClass = 'group gap-3 rounded-lg px-2 py-2 text-sm font-medium';

  return (
    <header className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                'rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground',
                pathname.startsWith(l.href) && 'bg-muted text-foreground',
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {!loading && !user && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
             
                <Link
                  href="/login"
                  className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-600 shadow-sm transition-all duration-300 hover:border-red-600 hover:bg-red-50 hover:shadow-md"
                >
                  <LogIn className="h-4 w-4" />
                  Log In
                </Link>
             

              
                <Link
                  href="/register"
                  className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-red-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-lg"
                >
                  <HeartHandshake className="h-4 w-4" />
                  Become a Donor
                </Link>
            </div>
          )}

          {user && (
            <DropdownMenu>
              <DropdownMenuTrigger
                className="group flex cursor-pointer items-center gap-2 rounded-full border bg-card py-1 pl-1 pr-3 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-muted"
                aria-label="Account menu"
              >
                <Avatar className="size-8 ring-2 ring-primary/20">
                  <AvatarImage src={user.avatar} alt="" />
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {user.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden max-w-28 truncate text-sm font-semibold sm:block">
                  {user.name.split(' ')[0]}
                </span>
                <ChevronDown className="size-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                sideOffset={10}
                className="w-72 rounded-xl p-2 shadow-xl"
              >
                <div className="flex items-center gap-3 rounded-lg bg-muted/60 p-3">
                  <Avatar className="size-12 ring-2 ring-card">
                    <AvatarImage src={user.avatar} alt="" />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {user.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-base font-bold leading-tight">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {user.email}
                    </p>
                    <div className="mt-2 flex items-center gap-1.5">
                      <Badge variant="secondary" className="capitalize">
                        {user.role}
                      </Badge>
                      <BloodBadge
                        group={user.bloodGroup}
                        className="min-w-0 px-1.5 py-0 text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-2 space-y-0.5">
                  <DropdownMenuItem
                    className={itemClass}
                    onSelect={() => router.push('/dashboard')}
                  >
                    <MenuIcon>
                      <LayoutDashboard />
                    </MenuIcon>{' '}
                    Dashboard
                  </DropdownMenuItem>
                  {/* <DropdownMenuItem
                    className={itemClass}
                    onSelect={() => router.push('/dashboard/profile')}
                  >
                    <MenuIcon>
                      <UserCircle />
                    </MenuIcon>{' '}
                    My profile
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className={itemClass}
                    onSelect={() =>
                      router.push('/dashboard/my-donation-requests')
                    }
                  >
                    <MenuIcon>
                      <Droplets />
                    </MenuIcon>{' '}
                    My requests
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className={itemClass}
                    onSelect={() => router.push('/funding')}
                  >
                    <MenuIcon>
                      <HandCoins />
                    </MenuIcon>{' '}
                    Funding
                  </DropdownMenuItem> */}
                </div>

                <DropdownMenuSeparator className="my-2" />
                <DropdownMenuItem
                  className={cn(
                    itemClass,
                    'text-destructive focus:bg-destructive/10 focus:text-destructive',
                  )}
                  onSelect={onLogout}
                >
                  <MenuIcon danger>
                    <LogOut />
                  </MenuIcon>{' '}
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="md:hidden"
                aria-label="Open menu"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-card p-6">
              <SheetTitle className="mb-6 font-display text-xl font-bold">
                Menu
              </SheetTitle>
              <div className="flex flex-col gap-1">
                {links.map(l => (
                  <SheetClose asChild key={l.href}>
                    <Link
                      href={l.href}
                      className="rounded-md px-3 py-3 text-base font-medium hover:bg-muted"
                    >
                      {l.label}
                    </Link>
                  </SheetClose>
                ))}
                {!user && (
                  <SheetClose asChild>
                    <Link
                      href="/login"
                      className="rounded-md px-3 py-3 text-base font-medium hover:bg-muted"
                    >
                      Login
                    </Link>
                  </SheetClose>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
