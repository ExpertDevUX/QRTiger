

'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { THEMES, Theme } from '@/lib/themes';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function ThemesSettingPage() {
    const [mounted, setMounted] = useState(false);
    const [activeThemeName, setActiveThemeName] = useState('default');
    const { toast } = useToast();

    useEffect(() => {
        setMounted(true);
        const storedTheme = localStorage.getItem('theme') || 'default';
        setActiveThemeName(storedTheme);
    }, []);

    const applyTheme = (themeName: string) => {
        const theme = THEMES.find(t => t.name === themeName);
        if (!theme) return;

        const root = document.documentElement;
        
        // Clear out old styles to ensure a clean slate
        const allVars = new Set([...Object.keys(theme.cssVars.light), ...Object.keys(theme.cssVars.dark)]);
        allVars.forEach(key => root.style.removeProperty(key));
        
        // Apply new theme variables for both modes
        Object.entries(theme.cssVars.light).forEach(([key, value]) => root.style.setProperty(key, value));
        Object.entries(theme.cssVars.dark).forEach(([key, value]) => {
             // In case a variable is defined in dark but not light
            if (!theme.cssVars.light[key as keyof typeof theme.cssVars.light]) {
                root.style.setProperty(key, value);
            }
        });

        // Re-apply the correct mode's variables based on current theme
        const isDark = root.classList.contains('dark');
        const varsToApply = isDark ? theme.cssVars.dark : theme.cssVars.light;
        for (const [key, value] of Object.entries(varsToApply)) {
            root.style.setProperty(key, value as string);
        }
        
        localStorage.setItem('theme', theme.name);
        // Remove custom theme if a predefined one is applied
        localStorage.removeItem('custom-theme-vars');
        setActiveThemeName(theme.name);

        toast({
            title: "Theme Applied",
            description: `The "${theme.displayName}" theme has been applied and saved.`,
        });
    };
    
    if (!mounted) {
        return null; // Avoids hydration mismatch
    }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">Themes Setting</h1>
            <p className="text-muted-foreground">Customize the look and feel of your application.</p>
        </div>
        <div className='flex items-center gap-2'>
            <Button variant="outline" asChild>
                <Link href="/admin/appearance/style-custom">
                    Customize Current Theme
                </Link>
            </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Select a Theme</CardTitle>
          <CardDescription>
            Choose a color scheme for your dashboard. Your selection is saved automatically.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {THEMES.map((theme) => (
            <div key={theme.name} className="relative">
                <Card 
                    className={cn(
                        "cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1",
                        activeThemeName === theme.name && "ring-2 ring-primary ring-offset-2 ring-offset-background"
                    )}
                    onClick={() => applyTheme(theme.name)}
                >
                    <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                        {theme.displayName}
                        {activeThemeName === theme.name && <Check className="h-5 w-5 text-primary" />}
                    </CardTitle>
                    </CardHeader>
                    <CardContent>
                    <div className="flex -space-x-2 overflow-hidden">
                        {Object.values(theme.colors).map((color, index) => (
                            <div
                                key={index}
                                className="w-10 h-10 rounded-full border-2 border-card"
                                style={{ backgroundColor: color }}
                            />
                        ))}
                    </div>
                    </CardContent>
                </Card>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
