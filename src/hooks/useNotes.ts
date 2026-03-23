import { useState, useCallback } from 'react';
import { Note, sampleNotes } from '@/lib/sample-notes';

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(sampleNotes);
  const [activeNoteId, setActiveNoteId] = useState<string>(sampleNotes[0].id);

  const activeNote = notes.find((n) => n.id === activeNoteId) || notes[0];

  const updateNote = useCallback((id: string, content: string) => {
    setNotes((prev) =>
      prev.map((note) => {
        if (note.id !== id) return note;
        const firstLine = content.split('\n')[0] || '';
        const title = firstLine.replace(/^#+\s*/, '').trim() || 'Untitled Note';
        return {
          ...note,
          content,
          title,
          updatedAt: new Date(),
        };
      })
    );
  }, []);

  const createNote = useCallback(() => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'Untitled Note',
      content: '# Untitled Note\n\nStart writing here...',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setNotes((prev) => [newNote, ...prev]);
    setActiveNoteId(newNote.id);
  }, []);

  const deleteNote = useCallback(
    (id: string) => {
      setNotes((prev) => {
        const filtered = prev.filter((n) => n.id !== id);
        if (id === activeNoteId && filtered.length > 0) {
          setActiveNoteId(filtered[0].id);
        }
        return filtered;
      });
    },
    [activeNoteId]
  );

  return {
    notes,
    activeNote,
    activeNoteId,
    setActiveNoteId,
    updateNote,
    createNote,
    deleteNote,
  };
}
