
'use client';

import { useState } from 'react';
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
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, Save, Trash2, Edit } from 'lucide-react';
import { cn } from '@/lib/utils';

type MenuItem = {
  id: string;
  name: string;
  url: string;
  isPublic: boolean;
};

export default function MenuPage() {
  const [menus, setMenus] = useState<MenuItem[]>([
    { id: '1', name: 'Home', url: '/public', isPublic: true },
    { id: '2', name: 'About', url: '#', isPublic: true },
    { id: '3', name: 'Contact', url: '#', isPublic: false },
  ]);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  const handleSaveItem = () => {
    if (!editingItem) return;

    // If ID exists, it's an update. If not, it's a new item.
    if (menus.some(m => m.id === editingItem.id)) {
        setMenus(menus.map((item) => (item.id === editingItem.id ? editingItem : item)));
    } else {
        setMenus([...menus, { ...editingItem, id: crypto.randomUUID() }]);
    }
    
    setEditingItem(null);
  };

  const handleAddNew = () => {
    setEditingItem({ id: '', name: '', url: '', isPublic: false });
  }

  const handleEditClick = (item: MenuItem) => {
    setEditingItem({ ...item });
  };
  
  const handleCancelEdit = () => {
      setEditingItem(null);
  }

  const handleTogglePublic = (id: string) => {
    setMenus(
      menus.map((item) =>
        item.id === id ? { ...item, isPublic: !item.isPublic } : item
      )
    );
  };
  
  const handleDeleteItem = (id: string) => {
    setMenus(menus.filter((item) => item.id !== id));
  };


  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Menu Management
        </h1>
        <p className="text-muted-foreground">
          Create and manage the navigation menus for your public-facing site.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>{editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}</CardTitle>
              <CardDescription>
                {editingItem ? 'Modify the details below.' : 'Click "Add New" to create a menu item.'}
              </CardDescription>
            </CardHeader>
            {editingItem ? (
                 <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="menu-name">Name</Label>
                        <Input
                        id="menu-name"
                        placeholder="e.g., Home"
                        value={editingItem.name}
                        onChange={(e) =>
                            setEditingItem({ ...editingItem, name: e.target.value })
                        }
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="menu-url">URL</Label>
                        <Input
                        id="menu-url"
                        placeholder="e.g., /"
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
                        Add New Menu Item
                    </Button>
                </CardContent>
            )}
          </Card>
        </div>
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Menu Items</CardTitle>
              <CardDescription>
                Your current navigation menu. Toggle to make items public.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>URL</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {menus.map((item) => (
                    <TableRow 
                        key={item.id}
                        className={cn("cursor-pointer", editingItem?.id === item.id && "bg-muted/80")}
                        onClick={() => handleEditClick(item)}
                    >
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>
                        <a
                          href={item.url}
                          onClick={(e) => e.stopPropagation()} // prevent row click from triggering
                          className="text-primary hover:underline"
                        >
                          {item.url}
                        </a>
                      </TableCell>
                      <TableCell onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`public-switch-${item.id}`}
                            checked={item.isPublic}
                            onCheckedChange={() => handleTogglePublic(item.id)}
                          />
                          <Label htmlFor={`public-switch-${item.id}`}>
                            <Badge variant={item.isPublic ? 'default' : 'secondary'}>
                                {item.isPublic ? 'Public' : 'Draft'}
                            </Badge>
                          </Label>
                        </div>
                      </TableCell>
                      <TableCell className="text-right space-x-1" onClick={(e) => e.stopPropagation()}>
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
