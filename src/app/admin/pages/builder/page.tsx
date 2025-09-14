

'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { PageBuilder, Element } from '@/components/page-builder/page-builder';
import { Button } from '@/components/ui/button';
import { Save, Send, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

// In a real app, this would be a more robust data structure, likely stored in a database.
type Page = {
  id: string;
  title: string;
  slug: string;
  status: 'draft' | 'published';
  description?: string;
  content: Element[];
};


export default function PageBuilderPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  
  const [page, setPage] = useState<Page | null>(null);
  const [elements, setElements] = useState<Element[]>([]);
  const pageId = searchParams.get('id');

  useEffect(() => {
    if (pageId) {
      const storedPages: Page[] = JSON.parse(localStorage.getItem('pages') || '[]');
      const currentPage = storedPages.find(p => p.id === pageId);
      if (currentPage) {
        setPage(currentPage);
        setElements(currentPage.content || []);
      } else {
        toast({ title: 'Error', description: 'Page not found.', variant: 'destructive' });
        router.push('/admin/pages');
      }
    }
  }, [pageId, router, toast]);

  const handleSave = (status: 'draft' | 'published') => {
    if (!page) return;

    const storedPages: Page[] = JSON.parse(localStorage.getItem('pages') || '[]');
    const updatedPages = storedPages.map(p => 
      p.id === page.id ? { ...p, content: elements, status } : p
    );
    localStorage.setItem('pages', JSON.stringify(updatedPages));
    
    toast({
      title: `Page ${status === 'published' ? 'Published' : 'Saved'}`,
      description: `Your page "${page.title}" has been saved.`,
    });

    if (status === 'published') {
        router.push('/admin/pages');
    }
  };

  if (!page) {
    return (
        <div className="flex justify-center items-center h-full">
            <p>Loading page...</p>
        </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
            <Button variant="ghost" asChild>
                <Link href="/admin/pages">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Pages
                </Link>
            </Button>
            <h1 className="text-3xl font-bold tracking-tight font-headline">
                Page Builder: <span className='text-primary'>{page.title}</span>
            </h1>
            <p className="text-muted-foreground">
            Drag and drop components to build your custom landing page.
            </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => handleSave('draft')}>
            <Save className="mr-2" />
            Save Draft
          </Button>
          <Button onClick={() => handleSave('published')}>
            <Send className="mr-2" />
            Publish
          </Button>
        </div>
      </div>
      <PageBuilder initialElements={elements} onElementsChange={setElements} />
    </div>
  );
}
