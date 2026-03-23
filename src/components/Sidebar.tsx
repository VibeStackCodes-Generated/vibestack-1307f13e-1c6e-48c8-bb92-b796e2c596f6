import { format } from 'date-fns';
import { Plus, FileText, Trash2, PenLine } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Note } from '@/lib/sample-notes';

interface SidebarProps {
  notes: Note[];
  activeNoteId: string;
  onSelectNote: (id: string) => void;
  onCreateNote: () => void;
  onDeleteNote: (id: string) => void;
}

export function Sidebar({
  notes,
  activeNoteId,
  onSelectNote,
  onCreateNote,
  onDeleteNote,
}: SidebarProps) {
  return (
    <div className="flex flex-col h-full bg-[hsl(210,18%,96%)] border-r border-border">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <PenLine className="w-4 h-4 text-primary-foreground" />
          </div>
          <h1 className="text-lg font-semibold text-foreground tracking-tight">NoteDown</h1>
        </div>
        <Button
          onClick={onCreateNote}
          className="w-full justify-start gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
          size="sm"
        >
          <Plus className="w-4 h-4" />
          New Note
        </Button>
      </div>

      {/* Notes List */}
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {notes.map((note) => (
            <div
              key={note.id}
              onClick={() => onSelectNote(note.id)}
              className={cn(
                'group flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-all duration-150',
                note.id === activeNoteId
                  ? 'bg-white shadow-sm border border-border/60'
                  : 'hover:bg-white/60 border border-transparent'
              )}
            >
              <FileText
                className={cn(
                  'w-4 h-4 mt-0.5 shrink-0',
                  note.id === activeNoteId
                    ? 'text-primary'
                    : 'text-muted-foreground'
                )}
              />
              <div className="flex-1 min-w-0">
                <p
                  className={cn(
                    'text-sm font-medium truncate',
                    note.id === activeNoteId
                      ? 'text-foreground'
                      : 'text-foreground/80'
                  )}
                >
                  {note.title}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {format(note.updatedAt, 'MMM d, yyyy')}
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteNote(note.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-destructive/10 transition-opacity"
                title="Delete note"
              >
                <Trash2 className="w-3.5 h-3.5 text-muted-foreground hover:text-destructive" />
              </button>
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Footer */}
      <div className="p-3 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          {notes.length} {notes.length === 1 ? 'note' : 'notes'}
        </p>
      </div>
    </div>
  );
}
