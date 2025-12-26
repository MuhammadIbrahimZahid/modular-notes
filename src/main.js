// src/main.js

import {
  addNote,
  deleteNote,
  editNote,
  searchNotes,
  getAllNotes,
  setNotes
} from "./notes.js";

import { saveNotes, loadNotes } from "./storage.js";
import { renderNotes } from "./ui.js";

const notesContainer = document.getElementById("notes-container");
const form = document.getElementById("note-form");
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const searchInput = document.getElementById("search");

// INIT
const storedNotes = loadNotes();
setNotes(storedNotes);
render();

// EVENTS
form.addEventListener("submit", e => {
  e.preventDefault();
  addNote(titleInput.value, contentInput.value);
  saveNotes(getAllNotes());
  render();
  form.reset();
});

searchInput.addEventListener("input", e => {
  const filtered = searchNotes(e.target.value);
  render(filtered);
});

// HELPERS
function render(notes = getAllNotes()) {
  renderNotes(notes, notesContainer, handleDelete, handleEdit);
}

function handleDelete(id) {
  deleteNote(id);
  saveNotes(getAllNotes());
  render();
}

function handleEdit(id, content) {
  editNote(id, content);
  saveNotes(getAllNotes());
  render();
}
