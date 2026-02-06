"use client";

import { Button } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";
import { useAuth, UserButton } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { ArrowLeft, CheckSquare /* , LogOut */, LogIn } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface HeaderProps {
  navLinks: { label: string; href: string }[];
}

export default function Header({ navLinks }: HeaderProps) {
  const { userId } = useAuth();
  const path = usePathname();
  const user = useQuery(api.functions.auth.getCurrentUserQuery);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      {userId ? (
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <CheckSquare className="h-6 w-6 text-primary" />
            <span className="text-xl font-semibold tracking-tight text-foreground">
              Taskly
            </span>
          </Link>

          <div className="flex items-center gap-3">
            {/* Lógica de Auth Buttons / User Button */}
            {userId ? (
              <div className="flex items-center gap-3">
                <nav className="hidden md:flex items-center gap-4 mr-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-sm font-medium hover:text-gray-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                {path === "/dashboard" ? (
                  <Button variant="ghost" size="sm" asChild>
                    <Link
                      href="/profile"
                      className="text-sm text-gray-500 font-light"
                    >
                      <LogIn className="h-4 w-4 text-gray-500 font-light" />
                      {user?.name} {/* {user?.lastName} */}
                    </Link>
                  </Button>
                ) : (
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/dashboard">
                      <ArrowLeft className="h-4 w-4 text-gray-500 font-light" />
                      Back to Tasks
                    </Link>
                  </Button>
                )}
                <UserButton afterSignOutUrl="/" />
              </div>
            ) : (
              <>
                <Button variant="ghost" asChild>
                  <Link href="/auth/sign-in">Log in</Link>
                </Button>
                <Button asChild>
                  <Link href="/auth/sign-up">Register</Link>
                </Button>
              </>
            )}

            {/* <Button variant="ghost" size="sm" asChild>
              <Link href="/">
                <LogOut className="mr-2 h-4 w-4" />
                Sign out
              </Link>
            </Button> */}
          </div>
        </div>
      ) : (
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <CheckSquare className="h-6 w-6 text-primary" />
            <span className="text-xl font-semibold tracking-tight text-foreground">
              Taskly
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <nav className="hidden md:flex items-center gap-4 mr-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium hover:text-gray-400 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <Button variant="ghost" asChild>
              <Link href="/auth/sign-in">Log ig</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/sign-up">Register</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
