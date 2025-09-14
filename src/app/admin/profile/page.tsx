
'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Save, Upload, User, Image as ImageIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const DEFAULT_USERNAME = "Admin User";

export default function ProfilePage() {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [avatarSrc, setAvatarSrc] = useState<string | null>(null);
  const [userName, setUserName] = useState(DEFAULT_USERNAME);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const savedAvatar = localStorage.getItem('user-avatar');
    const savedName = localStorage.getItem('user-name') || DEFAULT_USERNAME;

    if (savedAvatar) setAvatarSrc(savedAvatar);
    setUserName(savedName);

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
        setAvatarSrc(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    try {
      if (avatarSrc) {
        localStorage.setItem('user-avatar', avatarSrc);
      } else {
        localStorage.removeItem('user-avatar');
      }
      localStorage.setItem('user-name', userName);

      toast({
        title: "Profile Saved",
        description: "Your profile has been updated.",
      });

      // Dispatch a storage event to notify other tabs/windows (like the user nav)
      window.dispatchEvent(new Event('storage'));

    } catch (error) {
        console.error(error);
        toast({
            title: "Error Saving",
            description: "Could not save settings. The image might be too large for local storage.",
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
          <h1 className="text-3xl font-bold tracking-tight font-headline">My Profile</h1>
          <p className="text-muted-foreground">Manage your personal information.</p>
        </div>
        <Button onClick={handleSave}>
          <Save className="mr-2" />
          Save Changes
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile Settings</CardTitle>
          <CardDescription>Update your avatar and display name.</CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1 flex flex-col items-center gap-4">
              <Avatar className="h-32 w-32">
                {avatarSrc ? (
                    <AvatarImage src={avatarSrc} alt="User Avatar"/>
                ) : (
                    <AvatarFallback className="text-4xl">{userName.charAt(0).toUpperCase()}</AvatarFallback>
                )}
              </Avatar>
              <Input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/png, image/jpeg, image/gif"
                />
                <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="mr-2" />
                    Upload Avatar
                </Button>
                <p className="text-sm text-muted-foreground text-center">
                    Recommended: Square image, max 2MB.
                </p>
          </div>
          <div className="md:col-span-2 space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="user-name">Display Name</Label>
                    <Input
                        id="user-name"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        placeholder="Your Name"
                    />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                        id="email"
                        type="email"
                        defaultValue="admin@powerhouse.com"
                        readOnly
                        disabled
                    />
                     <p className="text-sm text-muted-foreground">
                       Your email address cannot be changed.
                    </p>
                </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
