
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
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
import { Slider } from '@/components/ui/slider';
import {
  Copy,
  Download,
  QrCode,
  Save,
  Trash2,
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';

type SavedQrCode = {
  id: string;
  name: string;
  url: string;
  public: boolean;
  shortcode: string;
};

export default function QrSetupPage() {
  const { toast } = useToast();
  const [url, setUrl] = useState('https://firebase.google.com');
  const [size, setSize] = useState([256]);
  const [quietZone, setQuietZone] = useState([2]);
  const [foregroundColor, setForegroundColor] = useState('#FFA500');
  const [backgroundColor, setBackgroundColor] = useState('#02066F');
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [savedCodes, setSavedCodes] = useState<SavedQrCode[]>([]);

  useEffect(() => {
    try {
        const storedCodes = localStorage.getItem('qr-codes');
        if (storedCodes) {
            setSavedCodes(JSON.parse(storedCodes));
        }
    } catch (e) {
        console.error("Failed to parse QR codes from localStorage", e);
        setSavedCodes([]);
    }
  }, []);

  useEffect(() => {
    // Save to localStorage whenever savedCodes changes.
    localStorage.setItem('qr-codes', JSON.stringify(savedCodes));
  }, [savedCodes]);

  const generateQrCode = () => {
    if (!url) return;
    setIsLoading(true);
    const encodedUrl = encodeURIComponent(url);
    const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${
      size[0]
    }x${size[0]}&data=${encodedUrl}&bgcolor=${backgroundColor.substring(
      1
    )}&color=${foregroundColor.substring(1)}&qzone=${quietZone[0]}`;

    // Use a timeout to simulate network delay for generating the QR code
    setTimeout(() => {
      setQrCodeUrl(qrApiUrl);
      setIsLoading(false);
    }, 500);
  };

  const handleSave = () => {
    if (!qrCodeUrl) return;
    const newCode: SavedQrCode = {
      id: crypto.randomUUID(),
      name: `QR Code for ${url.substring(0, 20)}...`,
      url: qrCodeUrl,
      public: true,
      shortcode: `[QR_CODE id="${Date.now()}"]`,
    };
    setSavedCodes([...savedCodes, newCode]);
    toast({
        title: "QR Code Saved",
        description: "Your new QR code has been added to the list.",
    });
  };

  const handleDelete = (id: string) => {
    setSavedCodes(savedCodes.filter(code => code.id !== id));
    toast({
        title: "QR Code Deleted",
        variant: "destructive"
    });
  }

  const handleDownload = () => {
    if (!qrCodeUrl) return;
    const link = document.createElement('a');
    link.href = qrCodeUrl;
    link.download = `qrcode-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          QR Setup
        </h1>
        <p className="text-muted-foreground">
          Generate, customize, and manage your QR codes.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>QR Code Generator</CardTitle>
              <CardDescription>
                Customize your QR code&apos;s appearance.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="url-input">Website URL</Label>
                <Input
                  id="url-input"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://example.com"
                />
              </div>

              <Separator />

              <div className="space-y-4">
                <Label>Size: {size[0]}px</Label>
                <Slider
                  value={size}
                  onValueChange={setSize}
                  min={64}
                  max={1024}
                  step={8}
                />
              </div>

              <div className="space-y-4">
                <Label>Border (Quiet Zone): {quietZone[0]}</Label>
                <Slider
                  value={quietZone}
                  onValueChange={setQuietZone}
                  min={0}
                  max={10}
                  step={1}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fg-color">Foreground Color</Label>
                  <Input
                    id="fg-color"
                    type="color"
                    value={foregroundColor}
                    onChange={(e) => setForegroundColor(e.target.value)}
                    className="h-10 p-1"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bg-color">Background Color</Label>
                  <Input
                    id="bg-color"
                    type="color"
                    value={backgroundColor}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                    className="h-10 p-1"
                  />
                </div>
              </div>

              <Button
                onClick={generateQrCode}
                disabled={isLoading || !url}
                className="w-full"
              >
                {isLoading ? 'Generating...' : 'Generate QR Code'}
                <QrCode className="ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Preview & Actions</CardTitle>
              <CardDescription>
                Your generated QR code will appear below.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-6">
              <div className="flex h-64 w-64 items-center justify-center rounded-lg border-2 border-dashed bg-muted">
                {isLoading && (
                  <div className="text-muted-foreground">Generating...</div>
                )}
                {!isLoading && qrCodeUrl ? (
                  <Image
                    src={qrCodeUrl}
                    alt="Generated QR Code"
                    width={size[0]}
                    height={size[0]}
                    className="rounded-md"
                  />
                ) : (
                  !isLoading && (
                    <div className="p-4 text-center text-muted-foreground">
                      Generate a QR code to see a preview.
                    </div>
                  )
                )}
              </div>
              {qrCodeUrl && !isLoading && (
                <div className="flex w-full max-w-sm flex-wrap justify-center gap-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={handleDownload}
                  >
                    <Download className="mr-2" />
                    Download
                  </Button>
                  <Button
                    variant="secondary"
                    className="flex-1"
                    onClick={handleSave}
                  >
                    <Save className="mr-2" />
                    Save QR Code
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Saved QR Codes</CardTitle>
          <CardDescription>
            Manage your previously generated QR codes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Shortcode</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {savedCodes.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="py-12 text-center text-muted-foreground"
                    >
                      You haven&apos;t saved any QR codes yet.
                    </TableCell>
                  </TableRow>
                ) : (
                  savedCodes.map((code) => (
                    <TableRow key={code.id}>
                      <TableCell className="font-medium">{code.name}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm">
                            {code.shortcode}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => {
                                navigator.clipboard.writeText(code.shortcode);
                                toast({title: "Shortcode copied!"});
                            }}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={code.public ? 'default' : 'secondary'}
                        >
                          {code.public ? 'Public' : 'Private'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(code.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
