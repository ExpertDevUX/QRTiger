

'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Save, Palette, Undo, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { THEMES } from '@/lib/themes';
import Link from 'next/link';

// Function to convert HSL string to a color object {h, s, l}
const hslStringToObj = (hslStr: string) => {
    if (!hslStr) return { h: 0, s: 0, l: 0 };
    const [h, s, l] = hslStr.split(' ').map(val => parseFloat(val.replace('%', '')));
    return { h, s, l };
};

// Function to convert a color object {h, s, l} to HSL string
const objToHslString = (hslObj: { h: number, s: number, l: number }) => {
    return `${hslObj.h.toFixed(0)} ${hslObj.s.toFixed(2)}% ${hslObj.l.toFixed(2)}%`;
};

export default function StyleCustomPage() {
    const [mounted, setMounted] = useState(false);
    const { toast } = useToast();
    
    // State to hold the current theme's base variables
    const [initialThemeVars, setInitialThemeVars] = useState<Record<string, string>>({});
    // State to hold live edits
    const [customVars, setCustomVars] = useState<Record<string, {h: number, s: number, l: number}>>({
        '--primary': {h: 25, s: 95, l: 53},
        '--background': {h: 0, s: 0, l: 100},
        '--accent': {h: 25, s: 95, l: 53}
    });

    useEffect(() => {
        setMounted(true);
        loadAndApplyTheme();
    }, []);

    const loadAndApplyTheme = () => {
        const root = document.documentElement;
        const isDark = root.classList.contains('dark');
        const themeName = localStorage.getItem('theme') || 'default';
        let currentVars;
        
        if (themeName === 'custom') {
            const customTheme = JSON.parse(localStorage.getItem('custom-theme-vars') || '{}');
            currentVars = isDark ? customTheme.dark : customTheme.light;
        } else {
             const theme = THEMES.find(t => t.name === themeName) || THEMES[0];
             currentVars = isDark ? theme.cssVars.dark : theme.cssVars.light;
        }

        const initialVars = {
            '--primary': hslStringToObj(currentVars['--primary']),
            '--background': hslStringToObj(currentVars['--background']),
            '--accent': hslStringToObj(currentVars['--accent']),
        }
        
        setCustomVars(initialVars);
        setInitialThemeVars({
             '--primary': objToHslString(initialVars['--primary']),
             '--background': objToHslString(initialVars['--background']),
             '--accent': objToHslString(initialVars['--accent']),
        });
    };

    const handleColorChange = (variable: keyof typeof customVars, value: string) => {
        const root = document.documentElement;
        const [h, s, l] = value.split(',').map(Number);
        
        setCustomVars(prev => ({
            ...prev,
            [variable]: {h, s, l}
        }));

        root.style.setProperty(variable, `${h} ${s}% ${l}%`);
    };

    const saveCustomTheme = () => {
        const customThemeVars = {
            light: {
                '--primary': objToHslString(customVars['--primary']),
                '--background': objToHslString(customVars['--background']),
                '--accent': objToHslString(customVars['--accent']),
                '--card': objToHslString(customVars['--background']),
                '--card-foreground': objToHslString(customVars['--primary']),
                '--popover': objToHslString(customVars['--background']),
                '--popover-foreground': objToHslString(customVars['--primary']),
                '--primary-foreground': '0 0% 100%',
                '--secondary': '0 0% 96.1%',
                '--secondary-foreground': '0 0% 9%',
                '--muted': '0 0% 96.1%',
                '--muted-foreground': '0 0% 45.1%',
                '--accent-foreground': '0 0% 100%',
                '--destructive': '0 84.2% 60.2%',
                '--border': '0 0% 89.8%',
                '--input': '0 0% 89.8%',
                '--ring': `${customVars['--primary'].h} ${customVars['--primary'].s}% ${customVars['--primary'].l}%`,
            },
            dark: {
                '--primary': objToHslString(customVars['--primary']),
                '--background': '240 10% 3.9%',
                '--accent': objToHslString(customVars['--accent']),
                '--foreground': '30 90% 70%',
                '--card': '240 10% 3.9%',
                '--card-foreground': '30 90% 70%',
                '--popover': '240 10% 3.9%',
                '--popover-foreground': '30 90% 70%',
                '--primary-foreground': '0 0% 0%',
                '--secondary': '240 3.7% 15.9%',
                '--secondary-foreground': '0 0% 98%',
                '--muted': '240 3.7% 15.9%',
                '--muted-foreground': '240 5% 64.9%',
                '--accent-foreground': '0 0% 0%',
                '--destructive': '0 62.8% 30.6%',
                '--border': '240 3.7% 15.9%',
                '--input': '240 3.7% 15.9%',
                '--ring': `${customVars['--primary'].h} ${customVars['--primary'].s}% ${customVars['--primary'].l}%`,
            }
        };

        localStorage.setItem('custom-theme-vars', JSON.stringify(customThemeVars));
        localStorage.setItem('theme', 'custom');
        
        // apply the saved theme immediately
        const root = document.documentElement;
        const isDark = root.classList.contains('dark');
        const varsToApply = isDark ? customThemeVars.dark : customThemeVars.light;
        
        const defaultTheme = THEMES[0];
        const allVars = new Set([...Object.keys(defaultTheme.cssVars.light), ...Object.keys(defaultTheme.cssVars.dark)]);
        allVars.forEach(key => root.style.removeProperty(key));

        Object.entries(varsToApply).forEach(([key, value]) => {
            root.style.setProperty(key, value);
        });

        toast({
            title: "Custom Theme Saved",
            description: "Your custom colors have been applied and saved.",
        });
    };

    const resetToOriginal = () => {
        const root = document.documentElement;
        Object.entries(initialThemeVars).forEach(([key, value]) => {
            root.style.setProperty(key, value);
        });
        setCustomVars({
            '--primary': hslStringToObj(initialThemeVars['--primary']),
            '--background': hslStringToObj(initialThemeVars['--background']),
            '--accent': hslStringToObj(initialThemeVars['--accent']),
        });
        toast({
            title: "Changes Reverted",
            description: "Colors have been reset to the last saved theme.",
        });
    };
    
    if (!mounted) {
        return null;
    }
    
    const colorToHex = (hslObj: {h: number, s: number, l: number}) => {
        if (!hslObj) return '#000000';
        let {h, s, l} = hslObj;
        s /= 100;
        l /= 100;
        const k = (n: number) => (n + h / 30) % 12;
        const a = s * Math.min(l, 1 - l);
        const f = (n: number) =>
            l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
        return `#${[0, 8, 4].map(n => 
            Math.round(f(n) * 255).toString(16).padStart(2, '0')).join('')}`;
    }

    const hexToHsl = (hex: string) => {
        let r = 0, g = 0, b = 0;
        if (hex.length == 4) {
            r = parseInt(hex[1] + hex[1], 16);
            g = parseInt(hex[2] + hex[2], 16);
            b = parseInt(hex[3] + hex[3], 16);
        } else if (hex.length == 7) {
            r = parseInt(hex[1] + hex[2], 16);
            g = parseInt(hex[3] + hex[4], 16);
            b = parseInt(hex[5] + hex[6], 16);
        }
        r /= 255; g /= 255; b /= 255;
        let cmin = Math.min(r,g,b), cmax = Math.max(r,g,b), delta = cmax - cmin, h = 0, s = 0, l = 0;
        if (delta == 0) h = 0;
        else if (cmax == r) h = ((g - b) / delta) % 6;
        else if (cmax == g) h = (b - r) / delta + 2;
        else h = (r - g) / delta + 4;
        h = Math.round(h * 60);
        if (h < 0) h += 360;
        l = (cmax + cmin) / 2;
        s = delta == 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
        s = +(s * 100).toFixed(1);
        l = +(l * 100).toFixed(1);
        return {h, s, l};
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                     <Button variant="ghost" asChild>
                        <Link href="/admin/appearance/themes">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Themes
                        </Link>
                    </Button>
                    <h1 className="text-3xl font-bold tracking-tight font-headline">Custom Styles</h1>
                    <p className="text-muted-foreground">Adjust your application's colors in real-time.</p>
                </div>
                <div className='flex items-center gap-2'>
                    <Button variant="outline" onClick={resetToOriginal}>
                        <Undo className="mr-2" />
                        Revert Changes
                    </Button>
                    <Button onClick={saveCustomTheme}>
                        <Save className="mr-2" />
                        Save Custom Theme
                    </Button>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Color Palette</CardTitle>
                    <CardDescription>Click on the color swatches to pick a new color. Changes are applied live to the current mode.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {Object.entries(customVars).map(([key, value]) => (
                        <div key={key} className="space-y-2">
                            <Label htmlFor={key} className="capitalize">{key.replace('--', '')} Color</Label>
                            <Input
                                id={key}
                                type="color"
                                value={colorToHex(value)}
                                onChange={(e) => {
                                    const {h, s, l} = hexToHsl(e.target.value);
                                    handleColorChange(key as keyof typeof customVars, `${h},${s},${l}`)
                                }}
                                className="h-12 p-1"
                            />
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
}
