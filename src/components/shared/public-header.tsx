'use client';

import { QrCode } from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/button';
import { useState, useEffect } from 'react';

type MenuItem = {
  id: string;
  name: string;
  url: string;
  isPublic: boolean;
};

// In a real app, this would be fetched from a database.
const getMenuItems = (): MenuItem[] => {
  if (typeof window !== 'undefined') {
    const storedMenus = localStorage.getItem('menus');
    if (storedMenus) {
      return JSON.parse(storedMenus);
    }
  }
  // Default menu items
  return [
    { id: '1', name: 'Home', url: '/', isPublic: true },
    { id: '2', name: 'About', url: '#', isPublic: true },
    { id: '3', name: 'Contact', url: '#', isPublic: false },
  ];
};

// In a real app, this would be saved to a database.
const saveMenuItems = (menus: MenuItem[]) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('menus', JSON.stringify(menus));
  }
};

export function PublicHeader() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  
  useEffect(() => {
    // This will only run on the client
    const items = getMenuItems();
    setMenuItems(items);
  }, []);

  const publicItems = menuItems.filter((item) => item.isPublic);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
      <Link href="/" className="flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
          <QrCode className="h-6 w-6 text-primary-foreground" />
        </div>
        <span className="text-lg font-semibold font-headline">QR Powerhouse</span>
      </Link>
      <nav className="hidden items-center gap-6 md:flex">
        {publicItems.map((item) => (
          <Link
            key={item.id}
            href={item.url}
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
          >
            {item.name}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <Button asChild variant="secondary">
          <Link href="/admin/login">Login</Link>
        </Button>
      </div>
    </header>
  );
}
