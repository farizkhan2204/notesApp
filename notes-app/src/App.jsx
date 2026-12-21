import React, { useState } from "react";

function App() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const [editIndex, setEditIndex] = useState(-1);

  function saveNote() {
    if (note.trim() === "") return;

    if (editIndex === -1) {
      setNotes([...notes, note]);
    } else {
      const updated = [...notes];
      updated[editIndex] = note;
      setNotes(updated);
      setEditIndex(-1);
    }

    setNote("");
  }

  function editNote(index) {
    setNote(notes[index]);
    setEditIndex(index);
  }

  function deleteNote(index) {
    setNotes(notes.filter((_, i) => i !== index));
    setNote("");
    setEditIndex(-1);
  }

  return (
    <>
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-md">

        <h1 className="mb-5 text-3xl font-bold text-gray-800">
          My Notes
        </h1>

        <input
          className="mb-3 w-full rounded border bg-white p-3"
          placeholder="Write a note"
          value={note}
          onChange={e => setNote(e.target.value)}
        />

        <button
          className="w-full rounded bg-yellow-400 p-3 font-bold"
          onClick={saveNote}
        >
          {editIndex === -1 ? "Add Note" : "Update Note"}
        </button>

        {notes.map((item, index) => (
          <div
            key={index}
            className="mt-4 rounded-lg bg-yellow-100 p-4 shadow"
          >
            <p className="mb-3">{item}</p>

            <button
              className="mr-2 rounded bg-blue-500 px-3 py-1 text-white"
              onClick={() => editNote(index)}
            >
              Edit
            </button>

            <button
              className="rounded bg-red-500 px-3 py-1 text-white"
              onClick={() => deleteNote(index)}
            >
              Delete
            </button>
          </div>
        ))}

      </div>
    </div>
    </>
  );
}

export default App;