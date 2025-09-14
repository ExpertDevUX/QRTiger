
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UsFlagIcon } from "../icons/us-flag-icon";
import { VnFlagIcon } from "../icons/vn-flag-icon";
import { logoutAction } from "@/lib/actions";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { THEMES } from "@/lib/themes";
import Link from "next/link";
import { useEffect, useState } from "react";

const applyThemeVars = (themeName: string, isDark: boolean) => {
    let themeCssVars;
    if (themeName === 'custom') {
        const customTheme = JSON.parse(localStorage.getItem('custom-theme-vars') || '{}');
        themeCssVars = isDark ? customTheme.dark : customTheme.light;
    } else {
        const theme = THEMES.find(t => t.name === themeName) || THEMES[0];
        themeCssVars = isDark ? theme.cssVars.dark : theme.cssVars.light;
    }
    
    if (themeCssVars) {
        const root = document.documentElement;
        const defaultTheme = THEMES[0];
        const allVars = new Set([...Object.keys(defaultTheme.cssVars.light), ...Object.keys(defaultTheme.cssVars.dark)]);
        allVars.forEach(key => root.style.removeProperty(key));

        for (const [key, value] of Object.entries(themeCssVars)) {
            root.style.setProperty(key, value as string);
        }
    }
};

const DEFAULT_USERNAME = "Admin User";

export function UserNav() {
  const { theme, setTheme } = useTheme();
  const [isMounted, setIsMounted] = useState(false);
  const [avatarSrc, setAvatarSrc] = useState<string | null>(null);
  const [userName, setUserName] = useState(DEFAULT_USERNAME);

  const loadProfile = () => {
      const savedAvatar = localStorage.getItem('user-avatar');
      const savedName = localStorage.getItem('user-name');
      setAvatarSrc(savedAvatar);
      setUserName(savedName || DEFAULT_USERNAME);
  }

  useEffect(() => {
    loadProfile();
    setIsMounted(true);
    
    window.addEventListener('storage', loadProfile);
    return () => {
      window.removeEventListener('storage', loadProfile);
    }
  }, []);

  const handleThemeToggle = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    const storedThemeName = localStorage.getItem('theme') || 'default';
    applyThemeVars(storedThemeName, newTheme === 'dark');
  };

  return (
    <div className="flex items-center gap-4">
       <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-9 w-9">
            <UsFlagIcon className="h-6 w-6" />
            <span className="sr-only">Change language</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-40" align="end">
            <DropdownMenuItem>
              <UsFlagIcon className="mr-2 h-4 w-4" />
              <span>English</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <VnFlagIcon className="mr-2 h-4 w-4" />
              <span>Vietnamese</span>
            </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Button
        variant="ghost"
        size="icon"
        className="h-9 w-9"
        onClick={handleThemeToggle}
      >
        <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
        <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        <span className="sr-only">Toggle theme</span>
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-9 w-9">
              {isMounted && avatarSrc && (
                <AvatarImage
                  src={avatarSrc}
                  alt="User Avatar"
                />
              )}
              <AvatarFallback>{userName.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">{isMounted ? userName : 'Loading...'}</p>
              <p className="text-xs leading-none text-muted-foreground">
                admin@powerhouse.com
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem asChild>
              <Link href="/admin/profile">Profile</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
                <Link href="/admin/settings">Settings</Link>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <form action={logoutAction} className="w-full">
            <DropdownMenuItem asChild>
              <button type="submit" className="w-full text-left">Log out</button>
            </DropdownMenuItem>
          </form>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
