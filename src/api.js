const API_URL = "https://notes-api.dicoding.dev/v2";

// Fetch all notes
export const fetchNotes = async () => {
  try {
    const response = await fetch(`${API_URL}/notes`);

    if (!response.ok) {
      const errorResult = await response.json();
      throw new Error(errorResult.message || "Failed to fetch notes");
    }

    const { data } = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching notes:", error.message);
    throw error;
  }
};

// Add new note
export const addNote = async (note) => {
  try {
    const response = await fetch(`${API_URL}/notes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(note),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to add note");
    }

    return result;
  } catch (error) {
    console.error("Error adding note:", error.message);
    throw error;
  }
};

// Delete a note by ID
export const deleteNote = async (noteId) => {
  try {
    const response = await fetch(`${API_URL}/notes/${noteId}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const errorResult = await response.json();
      throw new Error(errorResult.message || "Failed to delete note");
    }

    return response.json();
  } catch (error) {
    console.error("Error deleting note:", error.message);
    throw error;
  }
};
