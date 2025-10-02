import React, { useState, useEffect } from 'react';
import { Save, Edit, Trash2 } from 'lucide-react';

const Notes = () => {
  const user = localStorage.getItem('user');
  const key = user ? `user_${user}_notes` : null;
  const [notes, setNotes] = useState([]);
  const [currentNote, setCurrentNote] = useState('');
  const [editingIndex, setEditingIndex] = useState(-1);

  useEffect(() => {
    if (key) {
      const savedNotes = JSON.parse(localStorage.getItem(key) || '[]');
      setNotes(savedNotes);
    }
  }, [key]);

  const saveNote = () => {
    if (currentNote.trim()) {
      let updatedNotes;
      if (editingIndex >= 0) {
        updatedNotes = notes.map((note, idx) => idx === editingIndex ? currentNote : note);
        setEditingIndex(-1);
      } else {
        updatedNotes = [...notes, currentNote];
      }
      setNotes(updatedNotes);
      if (key) localStorage.setItem(key, JSON.stringify(updatedNotes));
      setCurrentNote('');
    }
  };

  const editNote = (index) => {
    setCurrentNote(notes[index]);
    setEditingIndex(index);
  };

  const deleteNote = (index) => {
    const updatedNotes = notes.filter((_, idx) => idx !== index);
    setNotes(updatedNotes);
    if (key) localStorage.setItem(key, JSON.stringify(updatedNotes));
  };

  if (!user) return <p>Please login</p>;

  return (
    <div className="notes">
      <h2>Study Notes</h2>
      <div className="note-editor">
        <textarea
          placeholder="Write your notes here..."
          value={currentNote}
          onChange={(e) => setCurrentNote(e.target.value)}
        />
        <button onClick={saveNote}><Save size={20} /> {editingIndex >= 0 ? 'Update' : 'Save'}</button>
      </div>
      <div className="notes-list">
        <h3>Saved Notes:</h3>
        {notes.map((note, idx) => (
          <div key={idx} className="note-item">
            <p>{note}</p>
            <div className="note-actions">
              <button onClick={() => editNote(idx)}><Edit size={16} /></button>
              <button onClick={() => deleteNote(idx)}><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notes;
