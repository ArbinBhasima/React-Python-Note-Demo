import React from "react"
import "../styles/Note.css"

function Note ({note, onDelete}){

    return <div className="note-container">
        <p className="note-title">{note.title}</p>
        <p className="note-content">{note.content}</p>
        <p className="note-date">{new Date(note.created_at).toLocaleString()}</p>
        <button onClick={() => onDelete(note.id)}>Delete</button>

    </div>
}

export default Note
