
'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { create } from 'zustand';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Upload, Trash2, CheckCircle, Search, List, Grid } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export type MediaItem = {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
  createdAt: string;
};

type MediaState = {
  media: MediaItem[];
  addMedia: (item: MediaItem) => void;
  removeMedia: (id: string) => void;
  setMedia: (media: MediaItem[]) => void;
};

// Zustand store for managing media state globally
const useMediaStore = create<MediaState>((set) => ({
  media: [],
  addMedia: (item) => set((state) => ({ media: [...state.media, item] })),
  removeMedia: (id) => set((state) => ({ media: state.media.filter((item) => item.id !== id) })),
  setMedia: (media) => set({ media }),
}));

export { useMediaStore };

interface MediaLibraryProps {
  onSelectItem?: (item: MediaItem) => void;
}

export function MediaLibrary({ onSelectItem }: MediaLibraryProps) {
  const { media, addMedia, removeMedia, setMedia } = useMediaStore();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');

  // Load media from localStorage on initial render
  useEffect(() => {
    try {
      const storedMedia = localStorage.getItem('media-library');
      if (storedMedia) {
        setMedia(JSON.parse(storedMedia));
      }
    } catch (error) {
      console.error("Failed to load media from localStorage", error);
    }
  }, [setMedia]);

  // Save media to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('media-library', JSON.stringify(media));
    } catch (error) {
       console.error("Failed to save media to localStorage", error);
       toast({
           title: "Could not save media",
           description: "The media library is too large for local storage.",
           variant: "destructive"
       })
    }
  }, [media, toast]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    for (const file of Array.from(files)) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast({
          title: "File too large",
          description: `${file.name} is larger than 5MB.`,
          variant: "destructive",
        });
        continue;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const newItem: MediaItem = {
          id: crypto.randomUUID(),
          name: file.name,
          url: event.target?.result as string,
          type: file.type,
          size: file.size,
          createdAt: new Date().toISOString(),
        };
        addMedia(newItem);
        toast({ title: 'Upload successful', description: `${file.name} has been added.` });
      };
      reader.readAsDataURL(file);
    }
    // Reset file input
    e.target.value = '';
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleDelete = (id: string) => {
    removeMedia(id);
    if(selectedItem?.id === id) {
        setSelectedItem(null);
    }
    toast({ title: 'Media deleted', variant: 'destructive' });
  }

  const handleSelect = (item: MediaItem) => {
    setSelectedItem(item);
  };
  
  const handleConfirmSelection = () => {
      if(selectedItem && onSelectItem) {
          onSelectItem(selectedItem);
      }
  }

  const filteredMedia = media.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const MediaGrid = () => (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {filteredMedia.map((item) => (
            <Card
            key={item.id}
            onClick={() => handleSelect(item)}
            className={cn(
                "cursor-pointer group relative overflow-hidden",
                selectedItem?.id === item.id && 'ring-2 ring-primary'
            )}
            >
            <CardContent className="p-0 aspect-square flex items-center justify-center">
                {item.type.startsWith('image/') ? (
                    <Image src={item.url} alt={item.name} layout="fill" objectFit="cover" />
                ) : (
                    <div className="p-2 text-center text-xs text-muted-foreground">{item.name}</div>
                )}
                <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {selectedItem?.id === item.id && (
                        <CheckCircle className="h-5 w-5 text-white bg-primary rounded-full" />
                    )}
                </div>
            </CardContent>
            </Card>
        ))}
    </div>
  );

  const MediaList = () => (
      <div className="border rounded-md">
          <div className="grid grid-cols-12 gap-4 p-2 bg-muted font-medium text-sm">
              <div className="col-span-5">Name</div>
              <div className="col-span-2">Type</div>
              <div className="col-span-2">Size</div>
              <div className="col-span-3">Date</div>
          </div>
          <div className="max-h-[400px] overflow-y-auto">
              {filteredMedia.map(item => (
                   <div 
                        key={item.id}
                        onClick={() => handleSelect(item)}
                        className={cn(
                            "grid grid-cols-12 gap-4 p-2 border-t cursor-pointer hover:bg-muted/50",
                            selectedItem?.id === item.id && "bg-muted"
                        )}
                    >
                        <div className="col-span-5 flex items-center gap-2 text-sm">
                            {item.type.startsWith('image/') && <Image src={item.url} alt={item.name} width={24} height={24} className="rounded-sm" />}
                            <span className="truncate">{item.name}</span>
                        </div>
                        <div className="col-span-2 text-sm text-muted-foreground">{item.type}</div>
                        <div className="col-span-2 text-sm text-muted-foreground">{(item.size / 1024).toFixed(1)} KB</div>
                        <div className="col-span-3 text-sm text-muted-foreground">{new Date(item.createdAt).toLocaleDateString()}</div>
                   </div>
              ))}
          </div>
      </div>
  )


  return (
    <div className="space-y-4 h-full flex flex-col">
       <Tabs defaultValue="upload" className="flex-shrink-0">
        <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="upload">Upload Files</TabsTrigger>
            <TabsTrigger value="library">Library</TabsTrigger>
        </TabsList>
        <TabsContent value="upload" className="mt-4">
             <div 
                className="flex items-center justify-center w-full"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                    e.preventDefault();
                    fileInputRef.current!.files = e.dataTransfer.files;
                    handleFileChange({ target: fileInputRef.current } as any);
                }}
            >
                <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/80">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 mb-4 text-muted-foreground"/>
                        <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                        <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 5MB</p>
                    </div>
                    <Input id="dropzone-file" ref={fileInputRef} type="file" className="hidden" onChange={handleFileChange} multiple />
                </label>
            </div> 
        </TabsContent>
        <TabsContent value="library" className="mt-4 space-y-4">
            <div className="flex justify-between items-center">
                <div className="relative w-full max-w-sm">
                    <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                        placeholder="Search library..." 
                        className="pl-8" 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-2">
                     <Button variant="outline" size="icon" onClick={() => setViewMode('grid')} disabled={viewMode === 'grid'}><Grid className="h-4 w-4"/></Button>
                     <Button variant="outline" size="icon" onClick={() => setViewMode('list')} disabled={viewMode === 'list'}><List className="h-4 w-4"/></Button>
                </div>
            </div>
            <div className="flex-grow overflow-auto h-[calc(100vh-20rem)] pr-2">
                {filteredMedia.length > 0 ? (
                    viewMode === 'grid' ? <MediaGrid /> : <MediaList />
                ) : (
                    <div className="text-center py-16 text-muted-foreground">No media found.</div>
                )}
            </div>
        </TabsContent>
      </Tabs>
      
      {onSelectItem && (
        <div className="flex-shrink-0 pt-4 border-t flex justify-end gap-2">
            <Button variant="destructive" onClick={() => handleDelete(selectedItem!.id)} disabled={!selectedItem}>
                <Trash2 className="mr-2"/> Delete
            </Button>
            <Button onClick={handleConfirmSelection} disabled={!selectedItem}>
                <CheckCircle className="mr-2"/> Select
            </Button>
        </div>
      )}
    </div>
  );
}

