import { Sidebar } from '@/components/Sidebar';
import { Editor } from '@/components/Editor';
import { useNotes } from '@/hooks/useNotes';

const Index = () => {
  const {
    notes,
    activeNote,
    activeNoteId,
    setActiveNoteId,
    updateNote,
    createNote,
    deleteNote,
  } = useNotes();

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      {/* Sidebar */}
      <div className="w-72 shrink-0 h-full">
        <Sidebar
          notes={notes}
          activeNoteId={activeNoteId}
          onSelectNote={setActiveNoteId}
          onCreateNote={createNote}
          onDeleteNote={deleteNote}
        />
      </div>

      {/* Main Editor Area */}
      <div className="flex-1 h-full min-w-0">
        {activeNote ? (
          <Editor note={activeNote} onUpdate={updateNote} />
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <div className="text-center">
              <p className="text-lg font-medium">No notes yet</p>
              <p className="text-sm mt-1">Create a new note to get started</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
