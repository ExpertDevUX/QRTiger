

"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Heading1,
  Image as ImageIcon,
  Move,
  Type,
  Video,
  X,
  Plus,
  MousePointerClick,
  SeparatorHorizontal,
  MoveVertical,
  Columns,
  LayoutTemplate,
  Component,
  GalleryVerticalEnd,
  Star,
  Quote,
  View,
  Columns2,
  Columns3,
  Columns4,
  Settings,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Upload,
  PanelLeft,
  PanelRight,
  PanelTop,
  Table as TableIcon,
  Code,
  Newspaper,
  List,
  Search,
  CheckCircle,
  Library,
  ImagePlay,
  Sparkles,
} from "lucide-react";
import { Button } from "../ui/button";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "../ui/sheet";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Slider } from "../ui/slider";
import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { MediaLibrary, useMediaStore } from "../media/media-library";
import type { MediaItem } from "../media/media-library";
import { useToast } from "@/hooks/use-toast";

type ElementType =
  | "Heading"
  | "Text"
  | "Image"
  | "Video"
  | "Button"
  | "Separator"
  | "Spacer"
  | "OneColumn"
  | "TwoColumns"
  | "ThreeColumns"
  | "FourColumns"
  | "SidebarLeft"
  | "SidebarRight"
  | "SidebarsBoth"
  | "Table"
  | "HTML"
  | "Quote"
  | "StarRating";

type SectionType = "Hero" | "Features" | "CTA" | "Post";

type ElementStyles = {
  color?: string;
  fontSize?: number;
  fontWeight?: 'normal' | 'bold';
  textAlign?: 'left' | 'center' | 'right';
  padding?: string;
  margin?: string;
  backgroundColor?: string;
  fontFamily?: string;
  // For separator & columns
  height?: string;
  width?: string;
  // For separator only
  thickness?: number; // thickness
  sepWidth?: number; // percentage
  // For Columns only
  backgroundImage?: string;
  backgroundSize?: 'cover' | 'contain' | 'auto';
  backgroundPosition?: string;
  backgroundRepeat?: 'no-repeat' | 'repeat';
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  // Animation
  animation?: 'none' | 'fadeIn' | 'slideInUp' | 'slideInDown' | 'slideInLeft' | 'slideInRight' | 'bounce';
  animationDuration?: string;
  animationDelay?: string;
}

export interface Element {
  id: string;
  type: ElementType;
  content: any;
  styles?: ElementStyles;
  // For headings and text, this can specify the tag (h1, h2, p, etc.)
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
  // For nested elements, e.g., columns
  children?: Element[][];
}


const ToolboxItem = ({
  type,
  icon,
  label,
  onDragStart,
  content
}: {
  type: ElementType | SectionType;
  icon: React.ReactNode;
  label: string;
  onDragStart: (e: React.DragEvent, type: ElementType | SectionType, content?: any) => void;
  content?: any;
}) => (
  <div
    draggable
    onDragStart={(e) => onDragStart(e, type, content)}
    className="flex cursor-grab items-center gap-3 rounded-lg border bg-card p-3 shadow-sm transition-shadow hover:shadow-md active:cursor-grabbing"
  >
    {icon}
    <span className="font-medium">{label}</span>
  </div>
);

const ColumnDropZone = ({ onDrop, onDragOver, onDragLeave, isOver, children, path }: { 
    onDrop: (e: React.DragEvent, path: string) => void,
    onDragOver: (e: React.DragEvent, path: string) => void,
    onDragLeave: (e: React.DragEvent) => void,
    isOver: boolean,
    children: React.ReactNode,
    path: string
}) => (
    <div 
        onDrop={(e) => onDrop(e, path)}
        onDragOver={(e) => onDragOver(e, path)}
        onDragLeave={onDragLeave}
        className={cn(
            "border border-dashed rounded-lg p-4 bg-muted/50 min-h-[100px] flex-1 flex flex-col items-center justify-center text-muted-foreground transition-colors",
            isOver ? "border-primary bg-primary/10" : "border-border",
            children ? "" : "gap-2"
        )}
    >
        {children ? children : (
            <>
                <Plus className="h-4 w-4"/>
                <span>Drop here</span>
            </>
        )}
    </div>
)

export const ElementRenderer = ({
  element,
  onRemove,
  onDrop,
  onDragOver,
  onDragLeave,
  draggedOverPath,
  path,
  onEdit,
  onDragStart
}: {
  element: Element;
  onRemove: (path: string) => void;
  onDrop: (e: React.DragEvent, path: string) => void,
  onDragOver: (e: React.DragEvent, path: string) => void,
  onDragLeave: (e: React.DragEvent) => void,
  draggedOverPath: string | null;
  path: string;
  onEdit: (element: Element) => void;
  onDragStart: (e: React.DragEvent, path: string) => void;
}) => {

  const getElementStyle = (el: Element): React.CSSProperties => {
    const style: React.CSSProperties = {};
    if (el.styles?.color) style.color = el.styles.color;
    if (el.styles?.fontSize) style.fontSize = `${el.styles.fontSize}px`;
    if (el.styles?.fontWeight) style.fontWeight = el.styles.fontWeight;
    if (el.styles?.textAlign) style.textAlign = el.styles.textAlign;
    if (el.styles?.fontFamily) style.fontFamily = el.styles.fontFamily;
    if (el.styles?.padding) style.padding = el.styles.padding;
    if (el.styles?.margin) style.margin = el.styles.margin;
    if (el.styles?.backgroundColor) style.backgroundColor = el.styles.backgroundColor;
    if (el.styles?.height) style.height = el.styles.height;
    if (el.styles?.width) style.width = el.styles.width;
    if (el.styles?.backgroundImage) style.backgroundImage = `url(${el.styles.backgroundImage})`;
    if (el.styles?.backgroundSize) style.backgroundSize = el.styles.backgroundSize;
    if (el.styles?.backgroundPosition) style.backgroundPosition = el.styles.backgroundPosition;
    if (el.styles?.backgroundRepeat) style.backgroundRepeat = el.styles.backgroundRepeat;
    if (el.styles?.objectFit) style.objectFit = el.styles.objectFit as any;

    if (el.styles?.animation && el.styles.animation !== 'none') {
        style.animationName = el.styles.animation;
        style.animationDuration = el.styles.animationDuration || '1s';
        style.animationDelay = el.styles.animationDelay || '0s';
        style.animationFillMode = 'both'; // Keep the state of the element after animation
    }
    return style;
  }
  
  const renderContent = () => {
    switch (element.type) {
      case "Heading":
      case "Text":
        const Tag = element.tag || (element.type === 'Heading' ? 'h1' : 'p');
        return <Tag style={getElementStyle(element)}>{element.content}</Tag>;
      case "Image":
        const imageUrl = typeof element.content === 'object' ? element.content.src : element.content;
        const altText = typeof element.content === 'object' ? element.content.alt : 'Image';
        const placeholderImg = PlaceHolderImages.find((img) => img.id === "dnd-image-placeholder");

        const imageStyles: React.CSSProperties = {
            position: 'relative',
            width: element.styles?.width || '100%',
            height: element.styles?.height || 'auto',
            aspectRatio: '16/9', // Default aspect ratio
            ...getElementStyle(element)
        };

        if(element.styles?.height) {
            delete imageStyles.aspectRatio;
        }

        return (
          <div style={imageStyles}>
            <Image
                src={imageUrl || placeholderImg?.imageUrl || "https://picsum.photos/seed/placeholder/600/400"}
                alt={altText || 'placeholder image'}
                fill
                className="rounded-lg"
                style={{ objectFit: (element.styles?.objectFit || 'cover') as any }}
            />
          </div>
        );
      case "Video":
        return (
          <div className="w-full bg-muted aspect-video rounded-lg flex items-center justify-center">
             <video 
                src={element.content} 
                controls 
                style={{ width: '100%', height: '100%', objectFit: (element.styles?.objectFit || 'contain') as any }}
            >
                Your browser does not support the video tag.
            </video>
          </div>
        );
      case "Button":
        return <Button style={getElementStyle(element)}>{element.content}</Button>;
      case "Separator":
        const sepStyle: React.CSSProperties = {
            height: `${element.styles?.thickness || 2}px`,
            width: `${element.styles?.sepWidth || 100}%`,
            backgroundColor: element.styles?.color || 'hsl(var(--border))',
            margin: 'auto'
        };
        return <div style={sepStyle} />;
      case "Spacer":
        return <div style={{ height: `${element.content}px` }} />;
      case "Table":
        return (
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Header 1</TableHead>
                        <TableHead>Header 2</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow>
                        <TableCell>Cell 1.1</TableCell>
                        <TableCell>Cell 1.2</TableCell>
                    </TableRow>
                     <TableRow>
                        <TableCell>Cell 2.1</TableCell>
                        <TableCell>Cell 2.2</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        )
      case "HTML":
          return <div style={getElementStyle(element)} dangerouslySetInnerHTML={{ __html: element.content }} />;
      case "Quote":
        const quoteLayout = element.content.layout || 'default';
        return (
            <blockquote className={cn(
                "border-l-4 border-primary pl-4 italic text-muted-foreground",
                {
                    'text-center border-0 border-t-4 border-b-4 py-4': quoteLayout === 'centered',
                    'relative': quoteLayout === 'fancy'
                }
            )}>
                {quoteLayout === 'fancy' && <Quote className="absolute -top-4 -left-2 h-8 w-8 text-primary/20"/>}
                <p>{element.content.text || "This is a great quote."}</p>
                <footer className="mt-2 text-sm font-semibold text-foreground">
                    - {element.content.author || "Author"}
                </footer>
            </blockquote>
        );
       case "StarRating":
        const rating = element.content.rating || 4;
        const maxRating = element.content.maxRating || 5;
        return (
            <div className="flex gap-1">
                {Array.from({ length: maxRating }).map((_, i) => (
                    <Star key={i} className={cn("h-6 w-6", i < rating ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground")}/>
                ))}
            </div>
        );
      case "OneColumn":
      case "TwoColumns":
      case "ThreeColumns":
      case "FourColumns":
      case "SidebarLeft":
      case "SidebarRight":
      case "SidebarsBoth":
        
        const getGridTemplateColumns = (type: ElementType) => {
            switch(type) {
                case "SidebarLeft": return '1fr 3fr';
                case "SidebarRight": return '3fr 1fr';
                case "SidebarsBoth": return '1fr 3fr 1fr';
                case "TwoColumns": return '1fr 1fr';
                case "ThreeColumns": return '1fr 1fr 1fr';
                case "FourColumns": return '1fr 1fr 1fr 1fr';
                default: return '1fr';
            }
        }
        
        const renderColumns = () => {
            const columns = element.children || [];
            return (
                <div className="grid gap-4" style={{...getElementStyle(element), gridTemplateColumns: getGridTemplateColumns(element.type)}}>
                    {columns.map((col, i) => {
                        const colPath = `${path}.${i}`;
                        return (
                            <ColumnDropZone 
                                key={i} 
                                path={`${colPath}.0`}
                                onDrop={onDrop}
                                onDragOver={onDragOver}
                                onDragLeave={onDragLeave}
                                isOver={(draggedOverPath || '').startsWith(`${colPath}.`)}
                            >
                                {col.length > 0 && 
                                    <div className="w-full">
                                        {col.map((child, childIndex) => (
                                            <ElementRenderer 
                                                key={child.id}
                                                element={child}
                                                onRemove={onRemove}
                                                onDrop={onDrop}
                                                onDragOver={onDragOver}
                                                onDragLeave={onDragLeave}
                                                draggedOverPath={draggedOverPath}
                                                path={`${colPath}.${childIndex}`}
                                                onEdit={onEdit}
                                                onDragStart={onDragStart}
                                            />
                                        ))}
                                        { (draggedOverPath === `${colPath}.${col.length}`) && <div className="h-10 w-full bg-primary/10 rounded-md border border-dashed border-primary"/> }
                                    </div>
                                }
                            </ColumnDropZone>
                        );
                    })}
                </div>
            );
        }

        return renderColumns();

      default:
        return null;
    }
  };

  return (
    <div 
        className="group relative rounded-lg border bg-card p-4 transition-all hover:bg-card/90 hover:shadow-lg my-2"
        data-element-id={path}
        draggable
        onDragStart={(e) => onDragStart(e, path)}
    >
      <div className="absolute -top-3 -left-3 flex items-center gap-1 z-10">
        <div className="flex h-7 w-7 cursor-grab items-center justify-center rounded-full border bg-background shadow-sm">
          <Move className="h-4 w-4 text-muted-foreground" />
        </div>
        <Button
            variant="outline"
            size="icon"
            className="h-7 w-7 opacity-0 transition-opacity group-hover:opacity-100"
            onClick={() => onEdit(element)}
        >
            <Settings className="h-4 w-4" />
        </Button>
        <Button
          variant="destructive"
          size="icon"
          className="h-7 w-7 opacity-0 transition-opacity group-hover:opacity-100"
          onClick={() => onRemove(path)}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
      {renderContent()}
    </div>
  );
};

const SettingsPanel = ({
  element,
  isOpen,
  onClose,
  onUpdate,
}: {
  element: Element | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (updatedElement: Element) => void;
}) => {
  const [editedElement, setEditedElement] = useState<Element | null>(element);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isMediaLibraryOpen, setIsMediaLibraryOpen] = useState(false);
  const { addMedia } = useMediaStore();
  const { toast } = useToast();

  useEffect(() => {
    setEditedElement(element);
  }, [element]);

  if (!editedElement) return null;

  const handleContentChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if(!editedElement) return;
    setEditedElement({ ...editedElement, content: e.target.value });
  };
  
  const handleObjectContentChange = (property: string, value: any) => {
    if (!editedElement) return;
    setEditedElement({
      ...editedElement,
      content: { ...editedElement.content, [property]: value },
    });
  };

  const handleImageContentChange = (property: 'src' | 'alt', value: string) => {
    if(!editedElement) return;
    const currentContent = typeof editedElement.content === 'object' ? editedElement.content : { src: '', alt: ''};
    setEditedElement({ 
        ...editedElement, 
        content: { ...currentContent, [property]: value }
    });
  }
  
  const handleStyleChange = (property: keyof ElementStyles, value: any) => {
    if(!editedElement) return;
    setEditedElement({ 
        ...editedElement, 
        styles: { ...editedElement.styles, [property]: value } 
    });
  }
  
  const handleTagChange = (value: Element['tag']) => {
    if(!editedElement) return;
    setEditedElement({ ...editedElement, tag: value });
  }

  const handleSave = () => {
    if (editedElement) {
        onUpdate(editedElement);
    }
    onClose();
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
       if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast({
          title: "File too large",
          description: `${file.name} is larger than 5MB.`,
          variant: "destructive",
        });
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUri = event.target?.result as string;

        // Create a new media item and add it to the store
        const newMediaItem: MediaItem = {
          id: crypto.randomUUID(),
          name: file.name,
          url: dataUri,
          type: file.type,
          size: file.size,
          createdAt: new Date().toISOString(),
        };
        addMedia(newMediaItem);
        
        // Update the element's content or style
        if(editedElement?.type === 'Image') {
            handleImageContentChange('src', dataUri);
        } else {
            handleStyleChange('backgroundImage', dataUri);
        }

        toast({
            title: "Image Uploaded",
            description: `${file.name} has been added to the library.`
        })
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectFromLibrary = (item: MediaItem) => {
    if (item.type.startsWith('image/')) {
        if(editedElement?.type === "Image") {
            handleImageContentChange('src', item.url);
        } else {
            handleStyleChange('backgroundImage', item.url);
        }
    }
    setIsMediaLibraryOpen(false);
  }

  const renderAnimationSettings = () => (
    <>
        <div className="space-y-2">
            <Label>Animation</Label>
            <Select
                value={editedElement.styles?.animation || 'none'}
                onValueChange={(value) => handleStyleChange('animation', value as ElementStyles['animation'])}
            >
                <SelectTrigger><SelectValue/></SelectTrigger>
                <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="fadeIn">Fade In</SelectItem>
                    <SelectItem value="slideInUp">Slide In Up</SelectItem>
                    <SelectItem value="slideInDown">Slide In Down</SelectItem>
                    <SelectItem value="slideInLeft">Slide In Left</SelectItem>
                    <SelectItem value="slideInRight">Slide In Right</SelectItem>
                    <SelectItem value="bounce">Bounce</SelectItem>
                </SelectContent>
            </Select>
        </div>
        <div className="space-y-2">
            <Label htmlFor="animation-duration-input">Animation Duration</Label>
            <Input
                id="animation-duration-input"
                placeholder="e.g., 1s or 500ms"
                value={editedElement?.styles?.animationDuration || ''}
                onChange={(e) => handleStyleChange('animationDuration', e.target.value)}
            />
        </div>
        <div className="space-y-2">
            <Label htmlFor="animation-delay-input">Animation Delay</Label>
            <Input
                id="animation-delay-input"
                placeholder="e.g., 0.5s or 200ms"
                value={editedElement?.styles?.animationDelay || ''}
                onChange={(e) => handleStyleChange('animationDelay', e.target.value)}
            />
        </div>
    </>
    );

  const renderTextSettings = () => {
    return (
        <>
            <div className="space-y-2">
                <Label htmlFor="content-input">Text</Label>
                <Textarea
                    id="content-input"
                    value={editedElement.content}
                    onChange={handleContentChange}
                    rows={3}
                />
            </div>
            <div className="space-y-2">
                <Label>Element Type</Label>
                <Select
                    value={editedElement.tag || (editedElement.type === 'Heading' ? 'h1' : 'p')}
                    onValueChange={(value: Element['tag']) => handleTagChange(value)}
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Select tag" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="h1">Heading 1</SelectItem>
                        <SelectItem value="h2">Heading 2</SelectItem>
                        <SelectItem value="h3">Heading 3</SelectItem>
                        <SelectItem value="h4">Heading 4</SelectItem>
                        <SelectItem value="h5">Heading 5</SelectItem>
                        <SelectItem value="h6">Heading 6</SelectItem>
                        <SelectItem value="p">Paragraph</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label>Font Family</Label>
                <Select
                    value={editedElement.styles?.fontFamily || 'inherit'}
                    onValueChange={(value) => handleStyleChange('fontFamily', value)}
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Select font" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="inherit">Default</SelectItem>
                        <SelectItem value='"Be Vietnam Pro", sans-serif'>Be Vietnam Pro</SelectItem>
                        <SelectItem value='Barlow, sans-serif'>Barlow</SelectItem>
                        <SelectItem value='Roboto, sans-serif'>Roboto</SelectItem>
                        <SelectItem value='"Open Sans", sans-serif'>Open Sans</SelectItem>
                        <SelectItem value='Lato, sans-serif'>Lato</SelectItem>
                        <SelectItem value='Montserrat, sans-serif'>Montserrat</SelectItem>
                        <SelectItem value='"Source Sans Pro", sans-serif'>Source Sans Pro</SelectItem>
                        <SelectItem value='Nunito, sans-serif'>Nunito</SelectItem>
                        <SelectItem value='Oswald, sans-serif'>Oswald</SelectItem>
                        <SelectItem value='Raleway, sans-serif'>Raleway</SelectItem>
                        <SelectItem value='Merriweather, serif'>Merriweather</SelectItem>
                        <SelectItem value='"Playfair Display", serif'>Playfair Display</SelectItem>
                        <SelectItem value='Arimo, sans-serif'>Arimo</SelectItem>
                        <SelectItem value='Tinos, serif'>Tinos</SelectItem>
                        <SelectItem value='Inter, sans-serif'>Inter</SelectItem>
                        <SelectItem value='"Public Sans", sans-serif'>Public Sans</SelectItem>
                        <SelectItem value='Arial, sans-serif'>Arial</SelectItem>
                        <SelectItem value='"Times New Roman", Times, serif'>Times New Roman</SelectItem>
                        <SelectItem value='Georgia, serif'>Georgia</SelectItem>
                        <SelectItem value='Verdana, sans-serif'>Verdana</SelectItem>
                        <SelectItem value='"Courier New", Courier, monospace'>Courier New</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label>Font Weight</Label>
                <Select
                    value={editedElement.styles?.fontWeight || 'normal'}
                    onValueChange={(value: 'normal' | 'bold') => handleStyleChange('fontWeight', value)}
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Select weight" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="normal">Normal</SelectItem>
                        <SelectItem value="bold">Bold</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label>Font Size: {editedElement.styles?.fontSize || 'Default'}</Label>
                <Slider
                    value={[editedElement.styles?.fontSize || 0]}
                    onValueChange={(value) => handleStyleChange('fontSize', value[0] === 0 ? undefined : value[0])}
                    min={0}
                    max={128}
                    step={1}
                />
                 <p className="text-sm text-muted-foreground">Set to 0 to use default size.</p>
            </div>
            <div className="space-y-2">
                <Label>Text Align</Label>
                <ToggleGroup
                    type="single"
                    value={editedElement.styles?.textAlign || 'left'}
                    onValueChange={(value: 'left' | 'center' | 'right') => {
                        if (value) handleStyleChange('textAlign', value)
                    }}
                    className="w-full grid grid-cols-3"
                >
                    <ToggleGroupItem value="left" aria-label="Align left"><AlignLeft className="h-4 w-4"/></ToggleGroupItem>
                    <ToggleGroupItem value="center" aria-label="Align center"><AlignCenter className="h-4 w-4"/></ToggleGroupItem>
                    <ToggleGroupItem value="right" aria-label="Align right"><AlignRight className="h-4 w-4"/></ToggleGroupItem>
                </ToggleGroup>
            </div>
            <div className="space-y-2">
                <Label htmlFor="color-input">Color</Label>
                <Input
                    id="color-input"
                    type="color"
                    value={editedElement.styles?.color || '#000000'}
                    onChange={(e) => handleStyleChange('color', e.target.value)}
                    className="h-10 p-1"
                />
            </div>
        </>
    )
  }
  
  const renderDimensionSettings = () => (
    <>
      <div className="space-y-2">
            <Label htmlFor="width-input">Width</Label>
            <Input
                id="width-input"
                placeholder="e.g., 100% or 300px"
                value={editedElement?.styles?.width || ''}
                onChange={(e) => handleStyleChange('width', e.target.value)}
            />
        </div>
        <div className="space-y-2">
            <Label htmlFor="height-input">Height</Label>
            <Input
                id="height-input"
                placeholder="e.g., auto or 400px"
                value={editedElement?.styles?.height || ''}
                onChange={(e) => handleStyleChange('height', e.target.value)}
            />
        </div>
        <div className="space-y-2">
            <Label>Object Fit</Label>
            <Select
                value={editedElement.styles?.objectFit || 'cover'}
                onValueChange={(value) => handleStyleChange('objectFit', value)}
            >
                <SelectTrigger><SelectValue/></SelectTrigger>
                <SelectContent>
                    <SelectItem value="cover">Cover</SelectItem>
                    <SelectItem value="contain">Contain</SelectItem>
                    <SelectItem value="fill">Fill</SelectItem>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="scale-down">Scale Down</SelectItem>
                </SelectContent>
            </Select>
        </div>
    </>
  )

  const renderImageSettings = () => {
    const content = typeof editedElement.content === 'object' ? editedElement.content : { src: '', alt: '' };
    return (
      <>
        <div className="space-y-2">
          <Label htmlFor="image-src-input">Image URL</Label>
          <Input
            id="image-src-input"
            value={content.src}
            onChange={(e) => handleImageContentChange('src', e.target.value)}
            placeholder="https://example.com/image.png"
          />
        </div>
         <div className="space-y-2">
            <Button
                variant="outline"
                className="w-full"
                onClick={() => setIsMediaLibraryOpen(true)}
            >
                <Library className="mr-2"/>
                Browse Library
            </Button>
            <Input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/*"
            />
            <Button
                variant="outline"
                className="w-full"
                onClick={() => fileInputRef.current?.click()}
            >
                <Upload className="mr-2" />
                Upload from Computer
            </Button>
        </div>
        <div className="space-y-2">
          <Label htmlFor="image-alt-input">Alt Text</Label>
          <Input
            id="image-alt-input"
            value={content.alt}
            onChange={(e) => handleImageContentChange('alt', e.target.value)}
            placeholder="Descriptive text for the image"
          />
        </div>
        <hr />
        {renderDimensionSettings()}
        <hr/>
        {renderSpacingSettings()}
        <hr/>
        {renderAnimationSettings()}
         <Dialog open={isMediaLibraryOpen} onOpenChange={setIsMediaLibraryOpen}>
            <DialogContent className="max-w-4xl h-[80vh]">
                <DialogHeader>
                    <DialogTitle>Media Library</DialogTitle>
                    <DialogDescription>
                        Select an image from your library or upload a new one.
                    </DialogDescription>
                </DialogHeader>
                <MediaLibrary onSelectItem={handleSelectFromLibrary} />
            </DialogContent>
        </Dialog>
      </>
    );
  };
  
    const renderVideoSettings = () => (
        <>
            <div className="space-y-2">
                <Label htmlFor="video-src-input">Video URL</Label>
                <Input
                    id="video-src-input"
                    value={editedElement.content}
                    onChange={handleContentChange}
                    placeholder="https://example.com/video.mp4"
                />
            </div>
            <hr />
            {renderDimensionSettings()}
        </>
    );

  const renderSpacingSettings = () => (
    <>
        <div className="space-y-2">
            <Label htmlFor="margin-input">Margin</Label>
            <Input
                id="margin-input"
                placeholder="e.g., 1rem or 10px 20px"
                value={editedElement?.styles?.margin || ''}
                onChange={(e) => handleStyleChange('margin', e.target.value)}
            />
        </div>
        <div className="space-y-2">
            <Label htmlFor="padding-input">Padding</Label>
            <Input
                id="padding-input"
                placeholder="e.g., 1rem or 10px 20px"
                value={editedElement?.styles?.padding || ''}
                onChange={(e) => handleStyleChange('padding', e.target.value)}
            />
        </div>
    </>
  );

  const renderSeparatorSettings = () => (
    <>
        <div className="space-y-2">
            <Label>Thickness (Height): {editedElement.styles?.thickness || 2}px</Label>
            <Slider
                value={[editedElement.styles?.thickness || 2]}
                onValueChange={(value) => handleStyleChange('thickness', value[0])}
                min={1}
                max={20}
                step={1}
            />
        </div>
        <div className="space-y-2">
            <Label>Width: {editedElement.styles?.sepWidth || 100}%</Label>
            <Slider
                value={[editedElement.styles?.sepWidth || 100]}
                onValueChange={(value) => handleStyleChange('sepWidth', value[0])}
                min={1}
                max={100}
                step={1}
            />
        </div>
        <div className="space-y-2">
            <Label htmlFor="color-input">Color</Label>
            <Input
                id="color-input"
                type="color"
                value={editedElement.styles?.color || '#e5e7eb'}
                onChange={(e) => handleStyleChange('color', e.target.value)}
                className="h-10 p-1"
            />
        </div>
    </>
  )
  
  const renderHTMLSettings = () => (
    <>
        <div className="space-y-2">
            <Label htmlFor="html-input">HTML Code</Label>
            <Textarea
                id="html-input"
                value={editedElement.content}
                onChange={handleContentChange}
                rows={10}
                placeholder="<div>Your HTML here</div>"
            />
        </div>
         <div className="space-y-2">
            <Label>Text Align</Label>
            <ToggleGroup
                type="single"
                value={editedElement.styles?.textAlign || 'left'}
                onValueChange={(value: 'left' | 'center' | 'right') => {
                    if (value) handleStyleChange('textAlign', value)
                }}
                className="w-full grid grid-cols-3"
            >
                <ToggleGroupItem value="left" aria-label="Align left"><AlignLeft className="h-4 w-4"/></ToggleGroupItem>
                <ToggleGroupItem value="center" aria-label="Align center"><AlignCenter className="h-4 w-4"/></ToggleGroupItem>
                <ToggleGroupItem value="right" aria-label="Align right"><AlignRight className="h-4 w-4"/></ToggleGroupItem>
            </ToggleGroup>
        </div>
    </>
  )

  const renderQuoteSettings = () => (
    <>
      <div className="space-y-2">
        <Label htmlFor="quote-text-input">Quote Text</Label>
        <Textarea
          id="quote-text-input"
          value={editedElement.content.text}
          onChange={(e) => handleObjectContentChange('text', e.target.value)}
          rows={4}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="quote-author-input">Author</Label>
        <Input
          id="quote-author-input"
          value={editedElement.content.author}
          onChange={(e) => handleObjectContentChange('author', e.target.value)}
        />
      </div>
      <div className="space-y-2">
            <Label>Layout</Label>
            <Select
                value={editedElement.content.layout || 'default'}
                onValueChange={(value) => handleObjectContentChange('layout', value)}
            >
                <SelectTrigger>
                    <SelectValue placeholder="Select layout" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="default">Default</SelectItem>
                    <SelectItem value="centered">Centered</SelectItem>
                    <SelectItem value="fancy">Fancy</SelectItem>
                </SelectContent>
            </Select>
        </div>
    </>
  );

  const renderStarRatingSettings = () => (
    <>
      <div className="space-y-2">
        <Label>Rating: {editedElement.content.rating || 4}</Label>
        <Slider
          value={[editedElement.content.rating || 4]}
          onValueChange={(value) => handleObjectContentChange('rating', value[0])}
          min={0}
          max={editedElement.content.maxRating || 5}
          step={1}
        />
      </div>
      <div className="space-y-2">
        <Label>Max Rating: {editedElement.content.maxRating || 5}</Label>
        <Slider
          value={[editedElement.content.maxRating || 5]}
          onValueChange={(value) => handleObjectContentChange('maxRating', value[0])}
          min={1}
          max={10}
          step={1}
        />
      </div>
    </>
  );

  const renderColumnSettings = () => (
    <>
        <div className="space-y-2">
            <Label htmlFor="bg-color-input">Background Color</Label>
            <Input
                id="bg-color-input"
                type="color"
                value={editedElement.styles?.backgroundColor || '#ffffff'}
                onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
                className="h-10 p-1"
            />
        </div>
        <div className="space-y-2">
            <Label htmlFor="bg-image-input">Background Image URL</Label>
            <Input
                id="bg-image-input"
                placeholder="https://example.com/image.png"
                value={editedElement.styles?.backgroundImage || ''}
                onChange={(e) => handleStyleChange('backgroundImage', e.target.value)}
            />
            <Button
                variant="outline"
                className="w-full"
                onClick={() => setIsMediaLibraryOpen(true)}
            >
                <Library className="mr-2"/>
                Browse Library
            </Button>
        </div>
        <div className="space-y-2">
            <Label>Background Size</Label>
            <Select
                value={editedElement.styles?.backgroundSize || 'cover'}
                onValueChange={(value) => handleStyleChange('backgroundSize', value)}
            >
                <SelectTrigger><SelectValue/></SelectTrigger>
                <SelectContent>
                    <SelectItem value="cover">Cover</SelectItem>
                    <SelectItem value="contain">Contain</SelectItem>
                    <SelectItem value="auto">Auto</SelectItem>
                </SelectContent>
            </Select>
        </div>
         <div className="space-y-2">
            <Label>Background Repeat</Label>
            <Select
                value={editedElement.styles?.backgroundRepeat || 'no-repeat'}
                onValueChange={(value) => handleStyleChange('backgroundRepeat', value)}
            >
                <SelectTrigger><SelectValue/></SelectTrigger>
                <SelectContent>
                    <SelectItem value="no-repeat">No Repeat</SelectItem>
                    <SelectItem value="repeat">Repeat</SelectItem>
                </SelectContent>
            </Select>
        </div>
         <div className="space-y-2">
            <Label htmlFor="bg-pos-input">Background Position</Label>
            <Input
                id="bg-pos-input"
                placeholder="e.g., center center"
                value={editedElement.styles?.backgroundPosition || 'center center'}
                onChange={(e) => handleStyleChange('backgroundPosition', e.target.value)}
            />
        </div>
        <hr/>
        {renderDimensionSettings()}
        <Dialog open={isMediaLibraryOpen} onOpenChange={setIsMediaLibraryOpen}>
            <DialogContent className="max-w-4xl h-[80vh]">
                <DialogHeader>
                    <DialogTitle>Media Library</DialogTitle>
                    <DialogDescription>
                        Select an image for the background.
                    </DialogDescription>
                </DialogHeader>
                <MediaLibrary onSelectItem={handleSelectFromLibrary} />
            </DialogContent>
        </Dialog>
    </>
  );


  const renderSettings = () => {
    switch(editedElement.type) {
        case 'Heading':
        case 'Text':
            return (
                <>
                    {renderTextSettings()}
                    <hr/>
                    {renderSpacingSettings()}
                    <hr/>
                    {renderAnimationSettings()}
                </>
            );
        case 'Button':
             return (
                <>
                    <div className="space-y-2">
                        <Label htmlFor="content-input">Text</Label>
                        <Input
                            id="content-input"
                            value={editedElement.content}
                            onChange={handleContentChange}
                        />
                    </div>
                    {renderTextSettings()}
                    <hr/>
                    {renderSpacingSettings()}
                    <hr/>
                    {renderAnimationSettings()}
                </>
            );
        case 'Image':
             return (
                <>
                    {renderImageSettings()}
                </>
            );
        case 'Video':
            return (
                <>
                    {renderVideoSettings()}
                    <hr/>
                    {renderSpacingSettings()}
                    <hr/>
                    {renderAnimationSettings()}
                </>
            );
        case 'Spacer':
            return (
                 <div className="space-y-2">
                    <Label htmlFor="content-input">Height (in pixels)</Label>
                    <Input
                        id="content-input"
                        type="number"
                        value={editedElement.content}
                        onChange={handleContentChange}
                    />
                </div>
            )
        case 'Separator':
             return (
                <>
                    {renderSeparatorSettings()}
                    <hr/>
                    {renderSpacingSettings()}
                    <hr/>
                    {renderAnimationSettings()}
                </>
            );
        case 'HTML':
            return (
                <>
                    {renderHTMLSettings()}
                     <hr/>
                    {renderSpacingSettings()}
                    <hr/>
                    {renderAnimationSettings()}
                </>
            )
        case 'Quote':
            return (
                <>
                    {renderQuoteSettings()}
                    <hr/>
                    {renderSpacingSettings()}
                    <hr/>
                    {renderAnimationSettings()}
                </>
            );
        case 'StarRating':
            return (
                <>
                    {renderStarRatingSettings()}
                    <hr/>
                    {renderSpacingSettings()}
                    <hr/>
                    {renderAnimationSettings()}
                </>
            );
        case 'OneColumn':
        case 'TwoColumns':
        case 'ThreeColumns':
        case 'FourColumns':
        case 'SidebarLeft':
        case 'SidebarRight':
        case 'SidebarsBoth':
            return (
                 <>
                    {renderColumnSettings()}
                    <hr/>
                    {renderSpacingSettings()}
                    <hr/>
                    {renderAnimationSettings()}
                </>
            )
        default:
            return (
                <>
                    <p>No specific editable properties for this element.</p>
                    <hr/>
                    {renderSpacingSettings()}
                    <hr/>
                    {renderAnimationSettings()}
                </>
            )
    }
  }

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle>Edit: {element?.type}</SheetTitle>
        </SheetHeader>
        <div className="py-4 space-y-4 flex-1 overflow-y-auto pr-6">
          {renderSettings()}
        </div>
        <SheetFooter>
            <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={onClose}>Cancel</Button>
                <Button onClick={handleSave}>Save Changes</Button>
            </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

// Helper function to create a deep copy of elements
const deepCopy = (obj: any) => JSON.parse(JSON.stringify(obj));

function findAndRemoveElement(elements: Element[], path: string): [Element[], Element | null] {
    const newElements = deepCopy(elements);
    const pathParts = path.split('.').map(Number);
    let current: any = { children: [newElements] }; 
    let parent: any = null;
    let finalIndex = -1;

    let currentArray = newElements;
    for (let i = 0; i < pathParts.length - 1; i++) {
        const index = pathParts[i];
        if (Array.isArray(currentArray) && currentArray[index]) {
            current = currentArray[index];
            if (current.children) {
                 currentArray = current.children;
            } else {
                 return [elements, null]; // Invalid path
            }
        } else if (Array.isArray(current) && current[index]) {
            current = current[index];
            if(current.children) {
                currentArray = current.children;
            }
        } else if(current.children && current.children[index]){
             currentArray = current.children[index];
             current = currentArray;
        }
    }
    
    parent = currentArray;
    finalIndex = pathParts[pathParts.length - 1];

    if (Array.isArray(parent) && parent.length > finalIndex) {
        const [removed] = parent.splice(finalIndex, 1);
        return [newElements, removed];
    } else if (parent.children && parent.children.length > finalIndex){
        const [removed] = parent.children.splice(finalIndex, 1);
         return [newElements, removed];
    }

    return [elements, null];
}


function findAndInsertElement(elements: Element[], elementToInsert: Element, path: string): Element[] {
    const newElements = deepCopy(elements);
    const pathParts = path.split('.').map(Number);
    const insertIndex = pathParts.pop()!;
    
    let targetArray: any = newElements;
    
    let currentLevel = targetArray;
    for (const part of pathParts) {
         if(currentLevel[part] && currentLevel[part].children) {
            currentLevel = currentLevel[part].children;
        } else if (Array.isArray(currentLevel[part])) {
             currentLevel = currentLevel[part];
        }
    }
    
    if(Array.isArray(currentLevel)) {
         targetArray = currentLevel;
    } else {
         return elements;
    }
   
    if(targetArray) {
        targetArray.splice(insertIndex, 0, elementToInsert);
    }

    return newElements;
}

function findAndUpdateElement(elements: Element[], updatedElement: Element): Element[] {
    const newElements = deepCopy(elements);

    function recurse(currentElements: Element[]): boolean {
        for (let i = 0; i < currentElements.length; i++) {
            const el = currentElements[i];
            if (el.id === updatedElement.id) {
                currentElements[i] = updatedElement;
                return true;
            }
            if (el.children) {
                for (const col of el.children) {
                    if (recurse(col)) {
                        return true;
                    }
                }
            }
        }
        return false;
    }
    
    recurse(newElements);
    return newElements;
}

interface PageBuilderProps {
    initialElements?: Element[];
    onElementsChange: (elements: Element[]) => void;
}

export function PageBuilder({ initialElements = [], onElementsChange }: PageBuilderProps) {
  const [elements, setElements] = useState<Element[]>(initialElements);
  const [draggedOverPath, setDraggedOverPath] = useState<string | null>(null);
  const [editingElement, setEditingElement] = useState<Element | null>(null);

  useEffect(() => {
    onElementsChange(elements);
  }, [elements, onElementsChange]);

  useEffect(() => {
    setElements(initialElements);
  }, [initialElements])

  const handleDragStart = (e: React.DragEvent, typeOrPath: ElementType | SectionType | string, content?: any) => {
    e.stopPropagation();
    const isMoving = !!e.currentTarget.closest('[data-element-id]');
    
    if (isMoving) {
        const data = { path: typeOrPath, isMoving: true };
        e.dataTransfer.setData("application/json", JSON.stringify(data));
    } else {
        const data = { type: typeOrPath, content, isSection: ["Hero", "Features", "CTA", "Post"].includes(typeOrPath as string) };
        e.dataTransfer.setData("application/json", JSON.stringify(data));
    }
  }

  const handleMoveStart = (e: React.DragEvent, path: string) => {
    e.stopPropagation();
    const data = { path, isMoving: true };
    e.dataTransfer.setData("application/json", JSON.stringify(data));
  };
  
  const generateUniqueId = (type: ElementType | SectionType) => {
    return `${type}-${crypto.randomUUID()}`;
  }

  const createSectionElements = (sectionType: SectionType): Element[] => {
    switch (sectionType) {
        case "Hero":
            return [
                { id: generateUniqueId(sectionType), type: "OneColumn", content: null, children: [[
                    { id: generateUniqueId("Heading"), type: "Heading", tag: 'h1', content: "Hero Title", styles: { fontSize: 60, fontWeight: 'bold', textAlign: 'center' } },
                    { id: generateUniqueId("Text"), type: "Text", tag: 'p', content: "This is a captivating hero subtitle. Explain your value proposition here.", styles: { fontSize: 20, textAlign: 'center', color: 'hsl(var(--muted-foreground))' } },
                    { id: generateUniqueId("Button"), type: "Button", content: "Learn More", styles: { margin: '20px auto', display: 'block' } },
                ]], styles: { padding: '4rem 0' } },
            ];
        case "Features":
             return [
                { id: generateUniqueId(sectionType), type: "ThreeColumns", content: null, children: [
                    [
                        { id: generateUniqueId("HTML"), type: "HTML", content: `<div class="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground mb-4 mx-auto"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg></div>`},
                        {id: generateUniqueId('Heading'), type: 'Heading', tag: 'h3', content: 'Feature One', styles: { textAlign: 'center' }},
                        {id: generateUniqueId('Text'), type: 'Text', tag: 'p', content: 'Briefly describe the feature and its benefit to the user.', styles: { textAlign: 'center', color: 'hsl(var(--muted-foreground))' }}
                    ],
                    [
                        { id: generateUniqueId("HTML"), type: "HTML", content: `<div class="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground mb-4 mx-auto"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 9 8 12 2 12"></polyline><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path></svg></div>`},
                        {id: generateUniqueId('Heading'), type: 'Heading', tag: 'h3', content: 'Feature Two', styles: { textAlign: 'center' }},
                        {id: generateUniqueId('Text'), type: 'Text', tag: 'p', content: 'Briefly describe the feature and its benefit to the user.', styles: { textAlign: 'center', color: 'hsl(var(--muted-foreground))' }}
                    ],
                    [
                        { id: generateUniqueId("HTML"), type: "HTML", content: `<div class="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground mb-4 mx-auto"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m11 17-5-5 1.4-1.4 3.6 3.6 7.6-7.6L20 8l-9 9z"></path></svg></div>`},
                        {id: generateUniqueId('Heading'), type: 'Heading', tag: 'h3', content: 'Feature Three', styles: { textAlign: 'center' }},
                        {id: generateUniqueId('Text'), type: 'Text', tag: 'p', content: 'Briefly describe the feature and its benefit to the user.', styles: { textAlign: 'center', color: 'hsl(var(--muted-foreground))' }}
                    ],
                ], styles: { padding: '4rem 0' } }
            ];
        case "CTA":
            return [
                { id: generateUniqueId(sectionType), type: "OneColumn", content: null, children: [[
                    { id: generateUniqueId("Heading"), type: "Heading", tag: 'h2', content: "Ready to Get Started?", styles: { fontWeight: 'bold', textAlign: 'center' } },
                    { id: generateUniqueId("Text"), type: "Text", tag: 'p', content: "Sign up now and get a special discount. Don't miss out on this limited-time offer.", styles: { fontSize: 18, textAlign: 'center', color: 'hsl(var(--muted-foreground))' } },
                    { id: generateUniqueId("Button"), type: "Button", content: "Sign Up Now", styles: { margin: '20px auto', display: 'block' } },
                ]], styles: { padding: '4rem 2rem', backgroundColor: 'hsl(var(--muted))', margin: '2rem 0', borderRadius: '0.5rem' } },
            ];
        case "Post":
            return [
                {
                    id: generateUniqueId('SidebarRight'),
                    type: 'SidebarRight',
                    content: null,
                    children: [
                        [ // Main Content
                            { id: generateUniqueId("Heading"), type: "Heading", tag: 'h1', content: "Post Title" },
                            { id: generateUniqueId("Text"), type: "Text", tag: 'p', content: "Posted on January 1, 2024 by Admin" },
                            { id: generateUniqueId("Image"), type: "Image", content: { src: 'https://picsum.photos/seed/post1/800/400', alt: 'Post image' } },
                            { id: generateUniqueId("Text"), type: "Text", tag: 'p', content: "This is the main content of the blog post. You can write your article here." },
                            { id: generateUniqueId("Text"), type: "Text", tag: 'p', content: "Add more paragraphs, images, and other components as needed." },
                        ],
                        [ // Sidebar
                            { id: generateUniqueId("Heading"), type: "Heading", tag: 'h3', content: "Search" },
                            { id: generateUniqueId("HTML"), type: "HTML", content: `<div class="flex items-center gap-2"><input type="text" class="border p-2 rounded-md w-full" placeholder="Search..."/> <button class="bg-primary text-primary-foreground p-2 rounded-md"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0.0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></button></div>` },
                            { id: generateUniqueId("Separator"), type: "Separator", content: null },
                            { id: generateUniqueId("Heading"), type: "Heading", tag: 'h3', content: "Categories" },
                            { id: generateUniqueId("HTML"), type: "HTML", content: `<ul class="list-disc pl-5 space-y-2"><li><a href="#" class="hover:underline">Category 1</a></li><li><a href="#" class="hover:underline">Category 2</a></li><li><a href="#" class="hover:underline">Category 3</a></li></ul>` },
                             { id: generateUniqueId("Separator"), type: "Separator", content: null },
                            { id: generateUniqueId("Heading"), type: "Heading", tag: 'h3', content: "Recent Posts" },
                            { id: generateUniqueId("HTML"), type: "HTML", content: `<ul class="space-y-2"><li><a href="#" class="hover:underline">Recent Post 1</a></li><li><a href="#" class="hover:underline">Recent Post 2</a></li><li><a href="#" class="hover:underline">Recent Post 3</a></li></ul>` },
                        ]
                    ]
                }
            ];
        default:
            return [];
    }
  }

  const handleDrop = (e: React.DragEvent, dropPath: string) => {
    e.preventDefault();
    e.stopPropagation();
    setDraggedOverPath(null);
    const dataString = e.dataTransfer.getData("application/json");
    if (!dataString) return;
    
    const data = JSON.parse(dataString);
    
    setElements(currentElements => {
        let tempElements = deepCopy(currentElements);
        let draggedElement: Element | null;

        // If isMoving, we first remove the element from its original position
        if (data.isMoving) {
            const [elementsAfterRemoval, removedElement] = findAndRemoveElement(tempElements, data.path);
            if (!removedElement) return currentElements; // Could not find element to move
            tempElements = elementsAfterRemoval;
            draggedElement = removedElement;
            // Adjust drop path if source was before destination in the same list
            const fromPathParts = data.path.split('.').map(Number);
            const toPathParts = dropPath.split('.').map(Number);
            const fromParentPath = fromPathParts.slice(0, -1).join('.');
            const toParentPath = toPathParts.slice(0, -1).join('.');
            
            if (fromParentPath === toParentPath && fromPathParts.at(-1)! < toPathParts.at(-1)!) {
                 toPathParts[toPathParts.length - 1]--;
                 dropPath = toPathParts.join('.');
            }
        } else { // It's a new element
            const { type, content: droppedContent, isSection } = data;
            if(isSection) {
                const sectionElements = createSectionElements(type as SectionType);
                const dropIndex = parseInt(dropPath.split('.')[0], 10);
                tempElements.splice(dropIndex, 0, ...sectionElements);
                return tempElements;
            }

            let content: any = droppedContent !== undefined ? droppedContent : `${type} Element`;
            if (type === 'Spacer') content = 50;
            if (type === 'Image') content = { src: PlaceHolderImages.find(p => p.id === 'dnd-image-placeholder')?.imageUrl || '', alt: 'placeholder' };
            if (type === 'Video') content = '';
            if (type === 'Table') content = {};
            if (type === 'HTML') content = '<!-- Your HTML here -->';
            if (type === 'Quote') content = { text: 'This is a great quote.', author: 'Author', layout: 'default' };
            if (type === 'StarRating') content = { rating: 4, maxRating: 5 };
            
            const columnCounts: Record<string, number> = {
                OneColumn: 1, TwoColumns: 2, ThreeColumns: 3, FourColumns: 4,
                SidebarLeft: 2, SidebarRight: 2, SidebarsBoth: 3
            };
            const numColumns = columnCounts[type as ElementType];
            const children = numColumns ? Array.from({ length: numColumns }).map(() => []) : undefined;

            draggedElement = {
                id: generateUniqueId(type), type: type as ElementType, content,
                tag: type === 'Heading' ? 'h1' : 'p', children, styles: {}
            };
        }

        if(!draggedElement) return tempElements;
        
        return findAndInsertElement(tempElements, draggedElement, dropPath);
    });
};

  const handleDragOver = (e: React.DragEvent, path: string) => {
    e.preventDefault();
    e.stopPropagation();
    setDraggedOverPath(path);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if(e.currentTarget.contains(e.relatedTarget as Node)) return;
    setDraggedOverPath(null);
  };

  const handleRemoveElement = (path: string) => {
    setElements(currentElements => {
      const [newElements] = findAndRemoveElement(currentElements, path);
      return newElements;
    });
  };

  const handleEditElement = (element: Element) => {
    setEditingElement(element);
  }

  const handleUpdateElement = (updatedElement: Element) => {
    setElements(prev => findAndUpdateElement(prev, updatedElement));
    setEditingElement(null);
  }

    const handleRootDrop = (e: React.DragEvent) => {
      handleDrop(e, `${elements.length}`);
    };

  return (
    <div className="flex flex-col gap-8">
      <Card>
        <CardHeader className="p-4">
          <CardTitle>Toolbox</CardTitle>
          <CardDescription>Drag elements to the canvas</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
            <Tabs defaultValue="components">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="components"><Component className="mr-2"/> Components</TabsTrigger>
                    <TabsTrigger value="layout"><Columns className="mr-2"/> Layout</TabsTrigger>
                    <TabsTrigger value="sections"><LayoutTemplate className="mr-2"/> Sections</TabsTrigger>
                </TabsList>
                <TabsContent value="components" className="p-4">
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    <ToolboxItem
                        type="Heading"
                        icon={<Heading1 className="h-5 w-5 text-primary" />}
                        label="Heading"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                        content="Heading"
                    />
                    <ToolboxItem
                        type="Text"
                        icon={<Type className="h-5 w-5 text-primary" />}
                        label="Text Block"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                        content="Some text content"
                    />
                    <ToolboxItem
                        type="Image"
                        icon={<ImageIcon className="h-5 w-5 text-primary" />}
                        label="Image"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                        content={{src: '', alt: 'Image'}}
                    />
                    <ToolboxItem
                        type="Video"
                        icon={<Video className="h-5 w-5 text-primary" />}
                        label="Video"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                        content="Video"
                    />
                     <ToolboxItem
                        type="Button"
                        icon={<MousePointerClick className="h-5 w-5 text-primary" />}
                        label="Button"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                        content="Click Me"
                    />
                    <ToolboxItem
                        type="Separator"
                        icon={<SeparatorHorizontal className="h-5 w-5 text-primary" />}
                        label="Separator"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                        content={null}
                    />
                    <ToolboxItem
                        type="Spacer"
                        icon={<MoveVertical className="h-5 w-5 text-primary" />}
                        label="Spacer"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                        content={50}
                    />
                     <ToolboxItem
                        type="Table"
                        icon={<TableIcon className="h-5 w-5 text-primary" />}
                        label="Table"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                        content={null}
                    />
                    <ToolboxItem
                        type="HTML"
                        icon={<Code className="h-5 w-5 text-primary" />}
                        label="HTML"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                        content={null}
                    />
                    <ToolboxItem
                        type="Quote"
                        icon={<Quote className="h-5 w-5 text-primary" />}
                        label="Quote"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                        content={null}
                    />
                     <ToolboxItem
                        type="StarRating"
                        icon={<Star className="h-5 w-5 text-primary" />}
                        label="Star Rating"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                        content={null}
                    />
                  </div>
                </TabsContent>
                <TabsContent value="layout" className="p-4">
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    <ToolboxItem
                        type="OneColumn"
                        icon={<View className="h-5 w-5 text-primary" />}
                        label="1 Column"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                        content={null}
                    />
                     <ToolboxItem
                        type="TwoColumns"
                        icon={<Columns2 className="h-5 w-5 text-primary" />}
                        label="2 Columns"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                        content={null}
                    />
                    <ToolboxItem
                        type="ThreeColumns"
                        icon={<Columns3 className="h-5 w-5 text-primary" />}
                        label="3 Columns"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                        content={null}
                    />
                    <ToolboxItem
                        type="FourColumns"
                        icon={<Columns4 className="h-5 w-5 text-primary" />}
                        label="4 Columns"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                        content={null}
                    />
                    <ToolboxItem
                        type="SidebarLeft"
                        icon={<PanelLeft className="h-5 w-5 text-primary" />}
                        label="Sidebar Left"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                        content={null}
                    />
                    <ToolboxItem
                        type="SidebarRight"
                        icon={<PanelRight className="h-5 w-5 text-primary" />}
                        label="Sidebar Right"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                        content={null}
                    />
                    <ToolboxItem
                        type="SidebarsBoth"
                        icon={<PanelTop className="h-5 w-5 text-primary rotate-90" />}
                        label="Sidebars Both"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                        content={null}
                    />
                  </div>
                </TabsContent>
                <TabsContent value="sections" className="p-4">
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    <ToolboxItem
                        type="Hero"
                        icon={<GalleryVerticalEnd className="h-5 w-5 text-primary" />}
                        label="Hero Section"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                    />
                     <ToolboxItem
                        type="Post"
                        icon={<Newspaper className="h-5 w-5 text-primary" />}
                        label="Post"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                    />
                    <ToolboxItem
                        type="Features"
                        icon={<List className="h-5 w-5 text-primary" />}
                        label="Features Section"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                    />
                    <ToolboxItem
                        type="CTA"
                        icon={<MousePointerClick className="h-5 w-5 text-primary" />}
                        label="Call to Action"
                        onDragStart={(e, type, content) => handleDragStart(e, type, content)}
                    />
                  </div>
                </TabsContent>
            </Tabs>
        </CardContent>
      </Card>
      <div
        onDrop={handleRootDrop}
        onDragOver={(e) => handleDragOver(e, `${elements.length}`)}
        onDragLeave={(e) => handleDragLeave(e)}
        className={cn(
            "rounded-xl border-2 border-dashed transition-colors min-h-[600px] p-4 bg-background",
            draggedOverPath === `${elements.length}` && "border-primary bg-primary/10"
        )}
      >
          {elements.length === 0 ? (
             <div 
                className={cn(
                    "flex h-full flex-col items-center justify-center text-center text-muted-foreground transition-colors min-h-[600px]",
                    draggedOverPath === '0' ? 'bg-primary/10' : ''
                )}
                onDragOver={(e) => handleDragOver(e, '0')}
                onDrop={(e) => handleDrop(e, '0')}
                onDragLeave={(e) => handleDragLeave(e)}
             >
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
                    <Plus/>
                </div>
              <p className="text-lg font-medium">Drop Zone</p>
              <p>Drag components or sections from the toolbox here.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {elements.map((el, index) => (
                <ElementRenderer
                  key={el.id}
                  element={el}
                  onRemove={handleRemoveElement}
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  draggedOverPath={draggedOverPath}
                  path={`${index}`}
                  onEdit={handleEditElement}
                  onDragStart={(e, path) => handleMoveStart(e, path)}
                />
              ))}
               { (draggedOverPath === `${elements.length}`) && <div className="h-10 w-full bg-primary/10 rounded-md border border-dashed border-primary"/> }
            </div>
          )}
      </div>
      <SettingsPanel
        isOpen={!!editingElement}
        onClose={() => setEditingElement(null)}
        element={editingElement}
        onUpdate={handleUpdateElement}
      />
    </div>
  );
}



    

    




    


