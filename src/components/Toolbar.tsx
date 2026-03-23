import {
  Bold,
  Italic,
  Heading1,
  Link,
  Code,
  List,
  Heading2,
  Quote,
  ListOrdered,
  Minus,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface ToolbarProps {
  textareaRef: React.RefObject<HTMLTextAreaElement | null>;
  onInsert: (before: string, after?: string, defaultText?: string) => void;
}

export function Toolbar({ onInsert }: ToolbarProps) {
  const tools = [
    { icon: Bold, label: 'Bold', shortcut: 'Ctrl+B', before: '**', after: '**', defaultText: 'bold text' },
    { icon: Italic, label: 'Italic', shortcut: 'Ctrl+I', before: '*', after: '*', defaultText: 'italic text' },
    { type: 'separator' as const },
    { icon: Heading1, label: 'Heading 1', before: '# ', after: '', defaultText: 'Heading' },
    { icon: Heading2, label: 'Heading 2', before: '## ', after: '', defaultText: 'Heading' },
    { type: 'separator' as const },
    { icon: Link, label: 'Link', before: '[', after: '](url)', defaultText: 'link text' },
    { icon: Code, label: 'Code Block', before: '```\n', after: '\n```', defaultText: 'code here' },
    { icon: Quote, label: 'Blockquote', before: '> ', after: '', defaultText: 'quote' },
    { type: 'separator' as const },
    { icon: List, label: 'Bullet List', before: '- ', after: '', defaultText: 'list item' },
    { icon: ListOrdered, label: 'Numbered List', before: '1. ', after: '', defaultText: 'list item' },
    { icon: Minus, label: 'Horizontal Rule', before: '\n---\n', after: '', defaultText: '' },
  ];

  return (
    <TooltipProvider delayDuration={300}>
      <div className="flex items-center gap-0.5 px-3 py-2 border-b border-border bg-[hsl(210,15%,97.5%)]">
        {tools.map((tool, i) => {
          if ('type' in tool && tool.type === 'separator') {
            return <Separator key={i} orientation="vertical" className="h-5 mx-1" />;
          }
          const t = tool as {
            icon: any;
            label: string;
            shortcut?: string;
            before: string;
            after: string;
            defaultText: string;
          };
          const Icon = t.icon;
          return (
            <Tooltip key={i}>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground hover:bg-accent"
                  onClick={() => onInsert(t.before, t.after, t.defaultText)}
                >
                  <Icon className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="text-xs">
                {t.label}
                {t.shortcut && (
                  <span className="ml-2 text-muted-foreground">{t.shortcut}</span>
                )}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </TooltipProvider>
  );
}
