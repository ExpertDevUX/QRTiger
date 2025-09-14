

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { FilePlus, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function NewPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [newPage, setNewPage] = useState({ title: '', slug: '', description: ''});

  const handleCreatePage = () => {
    if (!newPage.title) {
        toast({
            title: "Error",
            description: "Page title is required.",
            variant: "destructive"
        })
        return;
    };

    const storedPages = JSON.parse(localStorage.getItem('pages') || '[]');
    const pageId = crypto.randomUUID();
    const slug = newPage.slug || newPage.title.toLowerCase().replace(/\s+/g, '-');

    const pageData = { 
        ...newPage,
        id: pageId,
        slug,
        status: 'draft',
        content: []
    };
    
    storedPages.push(pageData);
    localStorage.setItem('pages', JSON.stringify(storedPages));

    toast({
        title: "Page Created",
        description: `The page "${newPage.title}" has been successfully created.`,
    })
    router.push(`/admin/pages/builder?id=${pageId}`);
  };

  const generateSlug = (title: string) => {
    return title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  }

  return (
    <div className="space-y-8">
      <div>
        <Button variant="ghost" asChild>
            <Link href="/admin/pages">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to all pages
            </Link>
        </Button>
      </div>
      
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>Add New Page</CardTitle>
          <CardDescription>
            Fill in the details to create a new page.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="page-title">Page Title</Label>
            <Input
              id="page-title"
              placeholder="e.g., Awesome Feature"
              value={newPage.title}
              onChange={(e) =>
                setNewPage({ ...newPage, title: e.target.value, slug: generateSlug(e.target.value) })
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="page-slug">Slug (URL)</Label>
            <Input
              id="page-slug"
              placeholder="auto-generated from title"
              value={newPage.slug}
              onChange={(e) =>
                setNewPage({ ...newPage, slug: e.target.value })
              }
            />
             <p className="text-sm text-muted-foreground">
                URL of the page will be: /{newPage.slug}
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="page-description">Description</Label>
            <Textarea
              id="page-description"
              placeholder="A short summary of your page for SEO and previews."
              value={newPage.description}
              onChange={(e) =>
                setNewPage({ ...newPage, description: e.target.value })
              }
            />
          </div>
          <div className='flex justify-end'>
            <Button onClick={handleCreatePage}>
              <FilePlus className="mr-2" />
              Create and Open Builder
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
