

'use client';

import type { ReactNode } from "react";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter,
  SidebarMenuSub,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import {
  Home,
  Settings,
  QrCode,
  LogOut,
  MenuSquare,
  Book,
  Folder,
  Link2,
  List,
  Plug,
  FileDown,
  Type,
  Library,
  ChevronDown,
  Search,
  Palette,
  LayoutTemplate,
  Image as ImageIcon,
  PenSquare,
  FilePieChart,
  Grid,
  FolderKanban,
  User,
  Users
} from "lucide-react";
import { UserNav } from "@/components/shared/user-nav";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/lib/actions";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";


const DEFAULT_TITLE = "QR Powerhouse";
const DEFAULT_LOGO_SIZE = 24;

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [isMounted, setIsMounted] = useState(false);
  const [logoSrc, setLogoSrc] = useState<string | null>(null);
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [logoSize, setLogoSize] = useState(DEFAULT_LOGO_SIZE);

  const loadSettings = () => {
      const savedLogo = localStorage.getItem('site-logo');
      const savedTitle = localStorage.getItem('site-title');
      const savedLogoSize = localStorage.getItem('site-logo-size');

      setLogoSrc(savedLogo);
      setTitle(savedTitle || DEFAULT_TITLE);
      setLogoSize(savedLogoSize ? parseInt(savedLogoSize, 10) : DEFAULT_LOGO_SIZE);
  };

  useEffect(() => {
    loadSettings();
    setIsMounted(true);
    
    window.addEventListener('storage', loadSettings);
    return () => {
      window.removeEventListener('storage', loadSettings);
    }
  }, []);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              {isMounted && logoSrc ? (
                 <Image src={logoSrc} alt="Logo" width={logoSize} height={logoSize} style={{ width: `${logoSize}px`, height: `${logoSize}px` }}/>
              ) : (
                 <QrCode className="h-6 w-6 text-primary-foreground" />
              )}
            </div>
            <span className="text-lg font-semibold font-headline text-sidebar-foreground">
              {isMounted ? title : DEFAULT_TITLE}
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Dashboard">
                <Link href="/admin/dashboard">
                  <Home className="h-5 w-5" />
                  <span>Dashboard</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="QR Setup">
                <Link href="/admin/qr-setup">
                  <QrCode className="h-5 w-5" />
                  <span>QR Setup</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Analysis Report">
                <Link href="/admin/analysis-report">
                  <FilePieChart className="h-5 w-5" />
                  <span>Analysis Report</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="SEO Setup">
                <Link href="/admin/seo-setup">
                  <Search className="h-5 w-5" />
                  <span>SEO Setup</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Pages">
                <Link href="/admin/pages">
                  <Grid className="h-5 w-5" />
                  <span>Pages</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Media Library">
                <Link href="/admin/media">
                  <FolderKanban className="h-5 w-5" />
                  <span>Media Library</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

             <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="User Management">
                    <Link href="/admin/users">
                        <Users className="h-5 w-5" />
                        <span>User Management</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Profile">
                    <Link href="/admin/profile">
                        <User className="h-5 w-5" />
                        <span>Profile</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>

            <Collapsible>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton className="w-full justify-between pr-2">
                  <div className="flex items-center gap-2">
                    <Palette className="h-5 w-5" />
                    <span>Appearance</span>
                  </div>
                  <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  <SidebarMenuItem>
                    <SidebarMenuSubButton asChild>
                      <Link href="/admin/appearance/themes">
                        <LayoutTemplate className="h-4 w-4" />
                        <span>Themes Setting</span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuSubButton asChild>
                      <Link href="/admin/appearance/logo">
                        <ImageIcon className="h-4 w-4" />
                        <span>Logo Setting</span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuSubButton asChild>
                      <Link href="/admin/appearance/style-custom">
                        <PenSquare className="h-4 w-4" />
                        <span>Style Custom</span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuItem>
                </SidebarMenuSub>
              </CollapsibleContent>
            </Collapsible>

            <Collapsible>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton className="w-full justify-between pr-2">
                  <div className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    <span>System Setting</span>
                  </div>
                  <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  <SidebarMenuItem>
                    <SidebarMenuSubButton asChild>
                      <Link href="/admin/system/menu">
                        <MenuSquare />
                        <span>Menu</span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuSubButton asChild>
                      <Link href="/admin/system/link">
                        <Link2 />
                        <span>Link</span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuSubButton asChild>
                      <Link href="/admin/system/plugins">
                        <Plug />
                        <span>Plugins</span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuItem>
                </SidebarMenuSub>
              </CollapsibleContent>
            </Collapsible>

          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <form action={logoutAction} className="w-full">
            <Button
              variant="ghost"
              className="w-full justify-start gap-2 px-2 text-sidebar-foreground/80 hover:text-sidebar-foreground"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </Button>
          </form>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm lg:px-6">
          <SidebarTrigger />
          <UserNav />
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
