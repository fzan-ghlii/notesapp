class NoteList extends HTMLElement {
  set notes(value) {
    this._notes = value;
    this.render();
  }

  render() {
    this.innerHTML = ''; // Bersihkan konten lama
    if (this._notes && this._notes.length > 0) {
      this._notes.forEach(note => {
        const noteItem = document.createElement('div');
        noteItem.classList.add('note-item');
        noteItem.innerHTML = `
          <h3>${note.title}</h3>
          <p>${note.body}</p>
          <button class="delete-button" data-id="${note.id}">Delete</button>
        `;
        this.appendChild(noteItem);
      });

      // Tambahkan event listener untuk tombol delete
      this.querySelectorAll('.delete-button').forEach(button => {
        button.addEventListener('click', (e) => {
          const noteId = e.target.getAttribute('data-id');
          this.dispatchEvent(new CustomEvent('deleteNote', {
            detail: { noteId },
            bubbles: true,
            composed: true,
          }));
        });
      });
    } else {
      this.innerHTML = '<p>Tidak Ada Catatan Yang Tersedia</p>';
    }
  }
}

// Cek apakah 'note-list' sudah didefinisikan sebelumnya
if (!customElements.get('note-list')) {
  customElements.define('note-list', NoteList);
}
