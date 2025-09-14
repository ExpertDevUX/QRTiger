
'use client';

import { useEffect, useState, use } from 'react';
import { notFound } from 'next/navigation';
import { Element } from '@/components/page-builder/page-builder';
import { PublicHeader } from '@/components/shared/public-header';
import { cn } from '@/lib/utils';
import Image from 'next/image';

type Page = {
  id: string;
  title: string;
  slug: string;
  status: 'draft' | 'published';
  description?: string;
  content: Element[];
};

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

    if (el.styles?.animation && el.styles.animation !== 'none') {
        style.animationName = el.styles.animation;
        style.animationDuration = el.styles.animationDuration || '1s';
        style.animationDelay = el.styles.animationDelay || '0s';
        style.animationFillMode = 'both';
    }
    
    return style;
};

// A slimmed-down renderer for public view, without all the builder controls.
const PublicElementRenderer = ({ element }: { element: Element }) => {

    const renderContent = () => {
         switch (element.type) {
            case "Heading":
            case "Text":
                const Tag = element.tag || (element.type === 'Heading' ? 'h1' : 'p');
                return <Tag style={getElementStyle(element)}>{element.content}</Tag>;
             case "Image":
                const imageUrl = typeof element.content === 'object' ? element.content.src : element.content;
                const altText = typeof element.content === 'object' ? element.content.alt : 'Image';
                
                const imageContainerStyles: React.CSSProperties = {
                    position: 'relative',
                    width: element.styles?.width || '100%',
                    height: element.styles?.height || 'auto',
                    aspectRatio: '16/9', // A fallback aspect ratio
                    ...getElementStyle(element), // Apply margin/padding etc.
                };

                 if (element.styles?.height) {
                    // Unset aspect ratio if height is specified to avoid conflict
                    delete imageContainerStyles.aspectRatio;
                }

                return (
                    <div style={imageContainerStyles}>
                         <Image 
                            src={imageUrl || "https://picsum.photos/seed/placeholder/600/400"} 
                            alt={altText || 'Image'}
                            fill
                            className="rounded-lg"
                            style={{ objectFit: (element.styles?.objectFit || 'cover') as any }}
                        />
                    </div>
                );
            case "Button":
                 const ButtonTag = 'button';
                 return <ButtonTag style={getElementStyle(element)} className="p-2 bg-primary text-primary-foreground rounded-md">{element.content}</ButtonTag>
            case "Separator":
                return <hr style={{ height: `${element.styles?.thickness || 2}px`, width: `${element.styles?.sepWidth || 100}%`, backgroundColor: element.styles?.color || 'hsl(var(--border))', margin: 'auto' }} />;
            case "Spacer":
                return <div style={{ height: `${element.content}px` }} />;
            case "HTML":
                return <div dangerouslySetInnerHTML={{ __html: element.content }} />;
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
                        {quoteLayout === 'fancy' && <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute -top-4 -left-2 h-8 w-8 text-primary/20"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2S6 3.75 6 5v6H4c0 8 5 9 8 9Z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2s-2 1.25-2 3v6h-2c0 8 5 9 8 9Z"/></svg>}
                        <p>{element.content.text || "This is a great quote."}</p>
                        <footer className="mt-2 text-sm font-semibold text-foreground">- {element.content.author || "Author"}</footer>
                    </blockquote>
                 )
            case "StarRating":
                const rating = element.content.rating || 4;
                const maxRating = element.content.maxRating || 5;
                return (
                    <div className="flex gap-1">
                        {Array.from({ length: maxRating }).map((_, i) => (
                            <svg key={i} className={`h-6 w-6 ${i < rating ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground"}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279L12 19.445l-7.416 4.364 1.48-8.279L0 9.306l8.332-1.151z"/></svg>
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
                 const getGridTemplateColumns = (type: string) => {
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
                const columns = element.children || [];
                return (
                    <div className="grid gap-4" style={{...getElementStyle(element), gridTemplateColumns: getGridTemplateColumns(element.type)}}>
                        {columns.map((col, i) => (
                            <div key={i}>
                                {col.map(child => <PublicElementRenderer key={child.id} element={child} />)}
                            </div>
                        ))}
                    </div>
                );
            default:
                return null;
        }
    };

    return <div className="my-2" style={getElementStyle(element)}>{renderContent()}</div>;
}


export default function DynamicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [page, setPage] = useState<Page | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const storedPages: Page[] = JSON.parse(localStorage.getItem('pages') || '[]');
        const foundPage = storedPages.find(p => p.slug === slug && p.status === 'published');
        
        if (foundPage) {
          setPage(foundPage);
        } else {
          setError(true);
        }
      } catch (e) {
        console.error("Failed to parse pages from localStorage", e);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
  }, [slug]);

  if (loading) {
    return <div className="flex justify-center items-center h-screen"><div>Loading page...</div></div>;
  }
  
  if (error || !page) {
    notFound();
  }

  return (
    <>
      <PublicHeader />
      <main className="pt-16">
        <div className="container mx-auto py-8 px-4">
            {page.content.map((element) => (
                <PublicElementRenderer 
                    key={element.id}
                    element={element}
                />
            ))}
        </div>
      </main>
    </>
  );
}
