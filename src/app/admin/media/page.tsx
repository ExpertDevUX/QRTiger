
'use client';

import { MediaLibrary } from '@/components/media/media-library';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function MediaPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Media Library</h1>
        <p className="text-muted-foreground">
          Manage your uploaded images, videos, and other files.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Media</CardTitle>
          <CardDescription>
            Upload new files and manage existing ones.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MediaLibrary />
        </CardContent>
      </Card>
    </div>
  );
}
