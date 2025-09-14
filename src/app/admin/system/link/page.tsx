
'use client';

import { useState, useEffect } from 'react';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Save, Trash2, Edit, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type LinkItem = {
  id: string;
  name: string;
  url: string;
};

const defaultLinks: LinkItem[] = [
    { id: '1', name: 'Firebase Console', url: 'https://console.firebase.google.com' },
    { id: '2', name: 'Google Fonts', url: 'https://fonts.google.com' },
    { id: '3', name: 'ShadCN UI Docs', url: 'https://ui.shadcn.com' },
]

export default function LinkPage() {
  const { toast } = useToast();
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [editingItem, setEditingItem] = useState<LinkItem | null>(null);

  useEffect(() => {
    const storedLinks = localStorage.getItem('links');
    if (storedLinks) {
      setLinks(JSON.parse(storedLinks));
    } else {
        localStorage.setItem('links', JSON.stringify(defaultLinks));
        setLinks(defaultLinks);
    }
  }, []);
  
  useEffect(() => {
    if (links.length > 0) {
        // Avoid saving the default links on first render if nothing has changed
        const storedLinks = localStorage.getItem('links');
        if (JSON.stringify(links) !== storedLinks) {
            localStorage.setItem('links', JSON.stringify(links));
        }
    }
  }, [links]);


  const handleSaveItem = () => {
    if (!editingItem || !editingItem.name || !editingItem.url) {
      toast({ title: "Error", description: "Name and URL cannot be empty.", variant: "destructive" });
      return;
    }

    if (links.some(m => m.id === editingItem.id)) {
        setLinks(links.map((item) => (item.id === editingItem.id ? editingItem : item)));
        toast({ title: "Link Updated" });
    } else {
        setLinks([...links, { ...editingItem, id: crypto.randomUUID() }]);
        toast({ title: "Link Added" });
    }
    
    setEditingItem(null);
  };

  const handleAddNew = () => {
    setEditingItem({ id: '', name: '', url: '' });
  }

  const handleEditClick = (item: LinkItem) => {
    setEditingItem({ ...item });
  };
  
  const handleCancelEdit = () => {
      setEditingItem(null);
  }
  
  const handleDeleteItem = (id: string) => {
    setLinks(links.filter((item) => item.id !== id));
    toast({ title: "Link Deleted", variant: 'destructive' });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied to clipboard!"});
  }


  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Link Management
        </h1>
        <p className="text-muted-foreground">
          Create and manage a repository of useful links.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>{editingItem ? 'Edit Link' : 'Add New Link'}</CardTitle>
              <CardDescription>
                {editingItem ? 'Modify the details below.' : 'Click "Add New" to create a link.'}
              </CardDescription>
            </CardHeader>
            {editingItem ? (
                 <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="link-name">Name</Label>
                        <Input
                        id="link-name"
                        placeholder="e.g., My Awesome Link"
                        value={editingItem.name}
                        onChange={(e) =>
                            setEditingItem({ ...editingItem, name: e.target.value })
                        }
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="link-url">URL</Label>
                        <Input
                        id="link-url"
                        placeholder="https://example.com"
                        value={editingItem.url}
                        onChange={(e) =>
                            setEditingItem({ ...editingItem, url: e.target.value })
                        }
                        />
                    </div>
                    <div className="flex justify-between gap-2">
                        <Button variant="ghost" onClick={handleCancelEdit}>Cancel</Button>
                        <Button onClick={handleSaveItem}>
                            <Save className="mr-2" />
                            Save
                        </Button>
                    </div>
                </CardContent>
            ) : (
                <CardContent>
                    <Button onClick={handleAddNew} className="w-full">
                        <PlusCircle className="mr-2" />
                        Add New Link
                    </Button>
                </CardContent>
            )}
          </Card>
        </div>
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Saved Links</CardTitle>
              <CardDescription>
                Your collection of saved links.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>URL</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {links.map((item) => (
                    <TableRow 
                        key={item.id}
                        className={cn(editingItem?.id === item.id && "bg-muted/80")}
                    >
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline truncate"
                        >
                          {item.url}
                        </a>
                      </TableCell>
                      <TableCell className="text-right space-x-1">
                        <Button variant="ghost" size="icon" onClick={() => copyToClipboard(item.url)}>
                            <Copy className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleEditClick(item)}>
                            <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDeleteItem(item.id)}>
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
      </div>
    </div>
  );
}
