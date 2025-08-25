class NoteItem extends HTMLElement {
    set note(note) {
      this.render(note);
    }
  
    render(note) {
      this.innerHTML = `
        <div class="note-item">
          <h3>${note.title}</h3>
          <p>${note.body}</p>
          <button class="delete-note" data-id="${note.id}">Delete</button>
        </div>
      `;
  
      this.querySelector('.delete-note').addEventListener('click', () => {
        const deleteEvent = new CustomEvent('deleteNote', {
          detail: { noteId: note.id },
          bubbles: true,
          composed: true,
        });
        this.dispatchEvent(deleteEvent);
      });
    }
  }
  
  customElements.define('note-item', NoteItem);