
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Search, CheckCircle, AlertCircle } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function SeoSetupPage() {
  const [pageUrl, setPageUrl] = useState('');
  const [seoTitle, setSeoTitle] = useState('Your Page Title');
  const [seoDescription, setSeoDescription] = useState('A compelling description of your page content, under 160 characters.');
  const [keywords, setKeywords] = useState<string[]>(['nextjs', 'seo', 'react']);
  const [newKeyword, setNewKeyword] = useState('');

  const addKeyword = () => {
      if (newKeyword && !keywords.includes(newKeyword)) {
          setKeywords([...keywords, newKeyword]);
          setNewKeyword('');
      }
  }

  const removeKeyword = (keywordToRemove: string) => {
      setKeywords(keywords.filter(k => k !== keywordToRemove));
  }

  return (
    <div className="space-y-8">
       <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-headline">SEO Setup</h1>
                <p className="text-muted-foreground">Optimize your pages for search engines.</p>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>On-Page SEO</CardTitle>
                        <CardDescription>Manually craft your SEO title, description, and keywords for optimal results.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="seo-title">SEO Title</Label>
                            <Input 
                                id="seo-title"
                                value={seoTitle}
                                onChange={(e) => setSeoTitle(e.target.value)}
                                maxLength={60}
                            />
                            <p className="text-sm text-muted-foreground">
                                {seoTitle.length} / 60 characters
                            </p>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="seo-description">Meta Description</Label>
                            <Textarea 
                                id="seo-description"
                                value={seoDescription}
                                onChange={(e) => setSeoDescription(e.target.value)}
                                className="h-24"
                                maxLength={160}
                            />
                            <p className="text-sm text-muted-foreground">
                                {seoDescription.length} / 160 characters
                            </p>
                        </div>
                        <div className="space-y-2">
                            <Label>Keywords</Label>
                            <div className="flex flex-wrap gap-2">
                                {keywords.map(kw => (
                                    <Badge key={kw} variant="default">
                                        {kw}
                                        <button onClick={() => removeKeyword(kw)} className="ml-2 text-primary-foreground/70 hover:text-primary-foreground">x</button>
                                    </Badge>
                                ))}
                            </div>
                            <div className="flex gap-2 mt-2">
                                <Input
                                    placeholder="Add a new keyword..."
                                    value={newKeyword}
                                    onChange={(e) => setNewKeyword(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && addKeyword()}
                                />
                                <Button onClick={addKeyword}>Add</Button>
                            </div>
                       </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Google Preview</CardTitle>
                        <CardDescription>This is how your page might appear in Google search results.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="p-4 border rounded-lg bg-background">
                            <p className="text-sm text-gray-500 truncate">https://yourapp.com/page-slug</p>
                            <h3 className="text-blue-600 text-xl font-medium truncate">{seoTitle || 'Your Page Title'}</h3>
                            <p className="text-sm text-gray-600">{seoDescription || 'A compelling description of your page content...'}</p>
                        </div>
                    </CardContent>
                </Card>

            </div>

            <div className="lg:col-span-1 space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>SEO Analysis</CardTitle>
                         <CardDescription>Check for common on-page SEO issues.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex gap-2">
                            <Input 
                                placeholder="https://example.com"
                                value={pageUrl}
                                onChange={(e) => setPageUrl(e.target.value)}
                            />
                            <Button variant="outline" size="icon"><Search/></Button>
                        </div>
                        <Separator />
                        <div className="space-y-3 text-sm">
                            <div className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500"/><span>Title tag is present</span></div>
                            <div className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500"/><span>Meta description is present</span></div>
                            <div className="flex items-center gap-2"><AlertCircle className="h-4 w-4 text-yellow-500"/><span>Image alt tags could be improved</span></div>
                             <div className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500"/><span>H1 tag found</span></div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>

    </div>
  );
}
