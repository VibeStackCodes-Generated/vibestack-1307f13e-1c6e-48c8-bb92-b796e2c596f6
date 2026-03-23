import { useRef, useCallback } from 'react';
import { Toolbar } from './Toolbar';
import { MarkdownPreview } from './MarkdownPreview';
import { Note } from '@/lib/sample-notes';
import { Eye, PenLine } from 'lucide-react';

interface EditorProps {
  note: Note;
  onUpdate: (id: string, content: string) => void;
}

export function Editor({ note, onUpdate }: EditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleInsert = useCallback(
    (before: string, after: string = '', defaultText: string = '') => {
      const textarea = textareaRef.current;
      if (!textarea) return;

      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const text = textarea.value;
      const selectedText = text.substring(start, end);
      const insertText = selectedText || defaultText;

      const newText =
        text.substring(0, start) + before + insertText + after + text.substring(end);

      onUpdate(note.id, newText);

      requestAnimationFrame(() => {
        textarea.focus();
        const cursorPos = start + before.length;
        if (selectedText) {
          textarea.setSelectionRange(
            cursorPos,
            cursorPos + selectedText.length
          );
        } else {
          textarea.setSelectionRange(
            cursorPos,
            cursorPos + defaultText.length
          );
        }
      });
    },
    [note.id, onUpdate]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'b') {
          e.preventDefault();
          handleInsert('**', '**', 'bold text');
        } else if (e.key === 'i') {
          e.preventDefault();
          handleInsert('*', '*', 'italic text');
        }
      }

      if (e.key === 'Tab') {
        e.preventDefault();
        const textarea = e.currentTarget;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const text = textarea.value;
        const newText = text.substring(0, start) + '  ' + text.substring(end);
        onUpdate(note.id, newText);
        requestAnimationFrame(() => {
          textarea.setSelectionRange(start + 2, start + 2);
        });
      }
    },
    [handleInsert, note.id, onUpdate]
  );

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <Toolbar textareaRef={textareaRef} onInsert={handleInsert} />

      {/* Split View */}
      <div className="flex-1 flex min-h-0">
        {/* Editor Pane */}
        <div className="flex-1 flex flex-col border-r border-border min-w-0">
          <div className="flex items-center gap-2 px-4 py-2 border-b border-border/50 bg-[hsl(210,15%,98.5%)]">
            <PenLine className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Editor
            </span>
          </div>
          <textarea
            ref={textareaRef}
            value={note.content}
            onChange={(e) => onUpdate(note.id, e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 w-full p-6 bg-white text-sm font-mono leading-relaxed resize-none focus:outline-none placeholder:text-muted-foreground/50"
            placeholder="Start writing markdown..."
            spellCheck={false}
          />
        </div>

        {/* Preview Pane */}
        <div className="flex-1 flex flex-col min-w-0 bg-white">
          <div className="flex items-center gap-2 px-4 py-2 border-b border-border/50 bg-[hsl(210,15%,98.5%)]">
            <Eye className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Preview
            </span>
          </div>
          <div className="flex-1 overflow-auto">
            <MarkdownPreview content={note.content} />
          </div>
        </div>
      </div>
    </div>
  );
}
