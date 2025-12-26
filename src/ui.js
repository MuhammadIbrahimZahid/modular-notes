// src/ui.js

export function renderNotes(notes, container, onDelete, onEdit) {
    container.innerHTML = "";
  
    notes.forEach(note => {
      const card = document.createElement("div");
      card.className = "note-card";
  
      const title = document.createElement("h3");
      title.textContent = note.title;
  
      const content = document.createElement("p");
      content.textContent = note.content;
  
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.onclick = () => {
        const newContent = prompt("Edit note:", note.content);
        if (newContent !== null) {
          onEdit(note.id, newContent);
        }
      };
  
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.onclick = () => onDelete(note.id);
  
      card.append(title, content, editBtn, deleteBtn);
      container.appendChild(card);
    });
  }
  