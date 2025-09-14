
'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Save, Upload, Image as ImageIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

const DEFAULT_TITLE = "QR Powerhouse";
const DEFAULT_LOGO_SIZE = 24;

export default function LogoSettingPage() {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [logoSrc, setLogoSrc] = useState<string | null>(null);
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [logoSize, setLogoSize] = useState([DEFAULT_LOGO_SIZE]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const savedLogo = localStorage.getItem('site-logo');
    const savedTitle = localStorage.getItem('site-title') || DEFAULT_TITLE;
    const savedLogoSize = localStorage.getItem('site-logo-size');

    if (savedLogo) setLogoSrc(savedLogo);
    setTitle(savedTitle);
    if (savedLogoSize) setLogoSize([parseInt(savedLogoSize, 10)]);

    setIsMounted(true);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
        toast({
          title: "File too large",
          description: "Please select an image smaller than 2MB.",
          variant: "destructive",
        });
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        setLogoSrc(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    try {
      if (logoSrc) {
        localStorage.setItem('site-logo', logoSrc);
      } else {
        localStorage.removeItem('site-logo');
      }
      localStorage.setItem('site-title', title);
      localStorage.setItem('site-logo-size', String(logoSize[0]));

      toast({
        title: "Settings Saved",
        description: "Your logo and title have been updated.",
      });

      // Dispatch a storage event to notify other tabs/windows (like the sidebar)
      window.dispatchEvent(new Event('storage'));

    } catch (error) {
        console.error(error);
        toast({
            title: "Error Saving",
            description: "Could not save settings. The logo might be too large for local storage.",
            variant: "destructive"
        })
    }
  };

  if (!isMounted) {
    return <div>Loading...</div>; // Or a skeleton loader
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Logo Setting</h1>
          <p className="text-muted-foreground">Customize your application's logo and title.</p>
        </div>
        <Button onClick={handleSave}>
          <Save className="mr-2" />
          Save Settings
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                <CardTitle>Settings</CardTitle>
                <CardDescription>Upload your logo and set your site title.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label>Logo</Label>
                    <Input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        accept="image/png, image/jpeg, image/svg+xml, image/gif"
                    />
                    <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                        <Upload className="mr-2" />
                        Upload Logo
                    </Button>
                     <p className="text-sm text-muted-foreground">
                        Recommended: SVG, PNG, or JPG. Max 2MB.
                    </p>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="site-title">Site Title</Label>
                    <Input
                        id="site-title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Your App Name"
                    />
                </div>
                <div className="space-y-2">
                    <Label>Logo Size: {logoSize[0]}px</Label>
                    <Slider
                        value={logoSize}
                        onValueChange={setLogoSize}
                        min={16}
                        max={64}
                        step={1}
                    />
                     <p className="text-sm text-muted-foreground">
                        Adjust the size of the logo in the sidebar.
                    </p>
                </div>
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-1">
            <Card>
                <CardHeader>
                <CardTitle>Preview</CardTitle>
                <CardDescription>This is how your logo and title will appear in the sidebar.</CardDescription>
                </CardHeader>
                <CardContent>
                <div className="p-4 rounded-lg bg-sidebar text-sidebar-foreground">
                     <div className="flex items-center gap-2">
                        <div className="flex items-center justify-center rounded-lg bg-primary" style={{ height: `${logoSize[0] * 1.5}px`, width: `${logoSize[0] * 1.5}px`}}>
                        {logoSrc ? (
                            <Image src={logoSrc} alt="Logo preview" width={logoSize[0]} height={logoSize[0]} style={{ width: `${logoSize[0]}px`, height: `${logoSize[0]}px` }} className="text-primary-foreground" />
                        ) : (
                            <ImageIcon style={{ width: `${logoSize[0]}px`, height: `${logoSize[0]}px` }} className="text-primary-foreground" />
                        )}
                        </div>
                        <span className="text-lg font-semibold font-headline">
                            {title}
                        </span>
                    </div>
                </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
