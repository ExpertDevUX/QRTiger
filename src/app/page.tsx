
import { PublicHeader } from '@/components/shared/public-header';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <>
      <PublicHeader />
      <main>
        {/* Hero Section */}
        <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center text-center px-4">
          <div 
            className="absolute inset-0 bg-cover bg-center" 
            style={{backgroundImage: "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop')", opacity: 0.2}}>
          </div>
          <div className="relative z-10 max-w-4xl mx-auto">
            <h1 
              data-ai-hint="futuristic technology"
              className="text-4xl md:text-6xl font-bold font-headline tracking-tight mb-4"
              style={{textShadow: '2px 2px 8px rgba(0,0,0,0.5)'}}
            >
              Unlock the Power of Connection with QR Codes
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-8">
              Welcome to QR Powerhouse, your all-in-one solution for creating, managing, and analyzing dynamic QR codes. Engage your audience like never before.
            </p>
            <div className="flex justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/admin/login">Get Started for Free</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">Why Choose QR Powerhouse?</h2>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">Discover the features that make our platform the ultimate tool for your marketing and engagement needs.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6 border rounded-lg bg-card" data-ai-hint="qr code scan">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground mx-auto mb-4">
                    {/* Placeholder for an icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Dynamic QR Codes</h3>
                  <p className="text-muted-foreground">Create QR codes that you can update anytime, without changing the code itself. Redirect users to new URLs, content, or offers on the fly.</p>
              </div>
              <div className="text-center p-6 border rounded-lg bg-card" data-ai-hint="analytics chart">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground mx-auto mb-4">
                    {/* Placeholder for an icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 16 12 14 15 10 9 8 12 2 12"></polyline><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path></svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">In-Depth Analytics</h3>
                  <p className="text-muted-foreground">Track every scan to understand your audience. Get insights on location, time, device, and more to optimize your campaigns.</p>
              </div>
              <div className="text-center p-6 border rounded-lg bg-card" data-ai-hint="custom design">
                   <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground mx-auto mb-4">
                    {/* Placeholder for an icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m11 17-5-5 1.4-1.4 3.6 3.6 7.6-7.6L20 8l-9 9z"></path></svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Custom Designs</h3>
                  <p className="text-muted-foreground">Make your QR codes stand out. Add logos, change colors, and choose from various shapes to match your brand identity perfectly.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
