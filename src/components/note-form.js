class NoteForm extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
  
      // Template untuk form
      const template = document.createElement('template');
      template.innerHTML = `
        <style>
          /* CSS form bisa ditaruh di sini */
          form {
            display: flex;
            flex-direction: column;
            gap: 12px;
            margin-bottom: 20px;
          }
          
          input, textarea {
            padding: 12px;
            border-radius: 6px;
            border: 1px solid #ddd;
            font-size: 16px;
          }
  
          button {
            padding: 10px;
            background-color: #ffc107;
            color: white;
            border: none;
            border-radius: 6px;
            cursor: pointer;
          }
        </style>
  
        <form id="addNoteForm">
          <label for="title">Judul</label>
          <input type="text" name="title" id="title" placeholder="Masukkan judul catatan" required>
          
          <label for="body">Isi Catatan</label>
          <textarea name="body" id="body" placeholder="Masukkan detail catatan" required></textarea>
          
          <button type="submit">Tambah Catatan</button>
        </form>
      `;
  
      this.shadowRoot.appendChild(template.content.cloneNode(true));
    }
  
    connectedCallback() {
      this.shadowRoot.querySelector('form').addEventListener('submit', (event) => {
        event.preventDefault();
        const title = this.shadowRoot.querySelector('#title').value;
        const body = this.shadowRoot.querySelector('#body').value;
  
        // Dispatch custom event 'submitNote'
        this.dispatchEvent(new CustomEvent('submitNote', {
          detail: { title, body },
          bubbles: true,
          composed: true
        }));
  
        event.target.reset();
      });
    }
  }
  
  customElements.define('note-form', NoteForm);
  