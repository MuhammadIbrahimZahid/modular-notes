// src/notes.js

let notes = [];

export function setNotes(initialNotes) {
  notes = initialNotes;
}

export function getAllNotes() {
  return notes;
}

export function addNote(title, content) {
  const note = {
    id: Date.now(),
    title,
    content,
    createdAt: new Date().toISOString(),
  };

  notes.push(note);
  return notes;
}

export function deleteNote(id) {
  notes = notes.filter((note) => note.id !== id);
  return notes;
}

export function editNote(id, newContent) {
  const note = notes.find((note) => note.id === id);
  if (note) {
    note.content = newContent;
  }
  return notes;
}

export function searchNotes(searchTerm) {
  return notes.filter((note) =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
}
