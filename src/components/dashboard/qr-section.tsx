"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { CornerDownLeft, Download } from "lucide-react";

export function QrSection() {
  const [qrCodeUrl, setQrCodeUrl] = useState<string>("");
  const [inputValue, setInputValue] = useState<string>("https://firebase.google.com");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const generateQrCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue) return;
    setIsLoading(true);
    const encodedUrl = encodeURIComponent(inputValue);
    const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=512x512&data=${encodedUrl}&bgcolor=02066F&color=FFA500&qzone=1`;
    // Simulate network delay
    setTimeout(() => {
        setQrCodeUrl(qrApiUrl);
        setIsLoading(false);
    }, 500);
  };
  
  const handleDownload = () => {
    if (!qrCodeUrl) return;
    const link = document.createElement('a');
    link.href = qrCodeUrl;
    link.download = 'qrcode.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>QR Code Setup</CardTitle>
        <CardDescription>
          Enter a URL to generate a custom QR code.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={generateQrCode} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="url">Website URL</Label>
            <Input
              id="url"
              placeholder="https://example.com"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              required
            />
          </div>
          <Button type="submit" disabled={isLoading || !inputValue} className="w-full">
            {isLoading ? "Generating..." : "Generate QR Code"}
            <CornerDownLeft className="ml-2 h-4 w-4" />
          </Button>
        </form>

        <div className="space-y-4">
            <div className="aspect-square w-full rounded-lg bg-background flex items-center justify-center border-2 border-dashed">
            {isLoading && <div className="text-muted-foreground">Generating...</div>}
            {!isLoading && qrCodeUrl && (
              <Image
                src={qrCodeUrl}
                alt="Generated QR Code"
                width={512}
                height={512}
                className="rounded-md"
              />
            )}
            {!isLoading && !qrCodeUrl && (
              <div className="text-center text-muted-foreground p-4">
                Your generated QR code will appear here.
              </div>
            )}
          </div>
          {qrCodeUrl && !isLoading && (
            <Button variant="outline" className="w-full" onClick={handleDownload}>
              <Download className="mr-2 h-4 w-4" />
              Download QR Code
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
