import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Settings</h1>
        <p className="text-muted-foreground">
          Customize the appearance and layout of your application.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>
            Change the look and feel of your dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>Color Theme</Label>
            <div className="flex items-center gap-2">
              <Button variant="outline">Default</Button>
              <Button>Ocean</Button>
              <Button variant="outline">Sunset</Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Select a color theme. This feature is a visual placeholder.
            </p>
          </div>
          <Separator />
          <div className="space-y-2">
            <Label htmlFor="logo">Logo</Label>
            <Input id="logo" type="file" />
            <p className="text-sm text-muted-foreground">
              Upload your company logo (PNG, JPG, SVG).
            </p>
          </div>
          <Separator />
          <div className="space-y-2">
            <Label htmlFor="favicon">Favicon</Label>
            <Input id="favicon" type="file" />
            <p className="text-sm text-muted-foreground">
              Upload a favicon for the browser tab (.ico, .png).
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
          <CardDescription>
            Manage your account settings.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" defaultValue="Admin User" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" defaultValue="admin@powerhouse.com" readOnly/>
            </div>
            <Button>Update Profile</Button>
        </CardContent>
      </Card>
    </div>
  );
}
