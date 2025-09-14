

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, Trash2, Edit, ExternalLink } from 'lucide-react';
import { Element } from '@/components/page-builder/page-builder';

type Page = {
  id: string;
  title: string;
  slug: string;
  status: 'draft' | 'published';
  description?: string;
  content: Element[];
};

const defaultPages: Page[] = [
    { id: '1', title: 'Home', slug: 'home', status: 'published', description: 'The main landing page', content: [] },
    { id: '2', title: 'About Us', slug: 'about', status: 'draft', description: 'Learn more about our company', content: [] },
    { id: '3', title: 'Contact Us', slug: 'contact', status: 'draft', description: 'Get in touch with us', content: [] },
    { id: '4', title: 'FAQ', slug: 'faq', status: 'draft', description: 'Frequently Asked Questions', content: [] },
    { id: '5', title: 'Privacy Policy', slug: 'privacy', status: 'draft', description: 'Our privacy policy', content: [] },
];

export default function PagesPage() {
  const router = useRouter();
  const [pages, setPages] = useState<Page[]>([]);

  useEffect(() => {
    const storedPages = localStorage.getItem('pages');
    if (storedPages) {
        setPages(JSON.parse(storedPages));
    } else {
        localStorage.setItem('pages', JSON.stringify(defaultPages));
        setPages(defaultPages);
    }
  }, []);

  const handleDeletePage = (id: string) => {
    const updatedPages = pages.filter((page) => page.id !== id);
    setPages(updatedPages);
    localStorage.setItem('pages', JSON.stringify(updatedPages));
  };
  
  const handleEditPage = (id: string) => {
    router.push(`/admin/pages/builder?id=${id}`);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Page Management
          </h1>
          <p className="text-muted-foreground">
            Create and manage all the pages for your site.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/pages/new">
            <PlusCircle className="mr-2" />
            Add New Page
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Pages</CardTitle>
          <CardDescription>
            A list of all pages on your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Slug</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pages.length === 0 ? (
                <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                        No pages found.
                    </TableCell>
                </TableRow>
              ) : pages.map((page) => (
                <TableRow key={page.id}>
                  <TableCell className="font-medium">{page.title}</TableCell>
                  <TableCell>
                    <div className='flex items-center gap-2'>
                        <span className='font-mono text-sm'>/{page.slug}</span>
                        {page.status === 'published' && (
                             <Button variant="ghost" size="icon" className="h-7 w-7" asChild>
                                <Link href={`/${page.slug}`} target="_blank">
                                    <ExternalLink className="h-4 w-4" />
                                </Link>
                            </Button>
                        )}
                    </div>
                  </TableCell>
                  <TableCell>
                      <Badge variant={page.status === 'published' ? 'default' : 'secondary'}>
                        {page.status === 'published' ? 'Published' : 'Draft'}
                      </Badge>
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button variant="ghost" size="icon" onClick={() => handleEditPage(page.id)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDeletePage(page.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
