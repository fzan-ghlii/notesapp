import './css/styles.css';
import { fetchNotes, addNote, deleteNote } from './api'; // API utility for interacting with the backend
import './components/app-bar';
import './components/note-form';
import './components/NoteList'; // Web Component for displaying notes
import './components/LoadingIndicator'; // Web Component for loading indicator

// Selectors
const noteListElement = document.querySelector('note-list');
const loadingIndicator = document.createElement('loading-indicator');
const noteFormElement = document.querySelector('note-form');


// Show loading indicator
const showLoading = () => {
  if (!document.body.contains(loadingIndicator)) {
    document.body.appendChild(loadingIndicator);
  }
};

// Hide loading indicator
const hideLoading = () => {
  if (document.body.contains(loadingIndicator)) {
    document.body.removeChild(loadingIndicator);
  }
};

// Display notes on the page
async function displayNotes() {
  showLoading();
  try {
    const notes = await fetchNotes();
    noteListElement.notes = notes;
  } catch (error) {
    alert('Failed to fetch notes. Please try again.');
  } finally {
    hideLoading();
  }
}


// Add new note
noteFormElement.addEventListener('submitNote', async (event) => {
  const { title, body } = event.detail;

  showLoading();
  try {
    await addNote({ title, body });
    displayNotes(); // Refresh note list setelah menambahkan note baru
  } catch (error) {
    alert('Failed to add note. Please try again.');
  } finally {
    hideLoading();
  }
});


// Delete note functionality
noteListElement.addEventListener('deleteNote', async (event) => {
  showLoading();
  try {
    await deleteNote(event.detail.noteId);
    displayNotes(); // Refresh note list after deletion
  } catch (error) {
    alert('Failed to delete note. Please try again.');
  } finally {
    hideLoading();
  }
});

// Initialize the app by displaying notes
document.addEventListener('DOMContentLoaded', displayNotes);
