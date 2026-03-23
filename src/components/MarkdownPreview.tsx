import { useMemo } from 'react';
import { marked } from 'marked';
import { ScrollArea } from '@/components/ui/scroll-area';

interface MarkdownPreviewProps {
  content: string;
}

marked.setOptions({
  breaks: true,
  gfm: true,
});

export function MarkdownPreview({ content }: MarkdownPreviewProps) {
  const html = useMemo(() => {
    try {
      return marked.parse(content) as string;
    } catch {
      return '<p>Error rendering markdown</p>';
    }
  }, [content]);

  return (
    <ScrollArea className="h-full">
      <div className="p-6 max-w-none">
        {content.trim() ? (
          <div
            className="markdown-preview"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            <p className="text-sm">Start typing to see the preview...</p>
          </div>
        )}
      </div>
    </ScrollArea>
  );
}
