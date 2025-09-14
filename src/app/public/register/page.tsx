
'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { QrCode } from 'lucide-react';
import { PublicHeader } from '@/components/shared/public-header';

export default function RegisterPage() {
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // In a real application, you would send this data to your server.
    // For this demo, we'll just show a success message and redirect.
    toast({
      title: 'Registration Successful!',
      description: 'You have been successfully registered.',
    });
    router.push('/dashboard');
  };

  return (
    <>
    <PublicHeader />
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 pt-16">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary">
                <QrCode className="h-8 w-8 text-primary-foreground" />
            </div>
          <CardTitle className="text-3xl font-bold font-headline">Register</CardTitle>
          <CardDescription>
            Fill out the form below to complete your registration.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="John Doe" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="123-456-7890"
                required
              />
            </div>
            <Button type="submit" className="w-full">
              Register
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
    </>
  );
}
