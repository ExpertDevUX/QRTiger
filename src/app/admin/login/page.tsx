
'use client';

import { LoginForm } from '@/components/auth/login-form';
import { QrCode } from 'lucide-react';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="flex flex-col items-center gap-4 mb-8">
        <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary">
            <QrCode className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="text-3xl font-bold font-headline text-primary">QR Powerhouse</h1>
      </div>
      <LoginForm />
    </main>
  );
}
