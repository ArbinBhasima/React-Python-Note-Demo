    import { useState, useEffect } from "react";
    import api from "../api";
    import Note from "../components/Note";
    import "../styles/Home.css"
    function Home() {
    const [notes, setNotes] = useState([]);
    const [title, setTitle] = useState("");
    const [contents, setContents] = useState("");

    useEffect(() => {
        getNotes();
    }, []);

    const getNotes = async () => {
        try {
        const { data } = await api.get("/api/notes/");
        setNotes(data);
        console.log(data);
        } catch (err) {
        alert(err);
        }
    };

    const deleteNote = async (id) => {
        try {
        const res = await api.delete(`/api/notes/delete/${id}/`);
        if (res.status === 204) {
            alert("Note deleted successfully");
            getNotes();
        } else {
            alert("Failed to delete note");
        }
        } catch (err) {
        alert(err);
        }
    };

    const createNote = async (e) => {
    e.preventDefault();
    try {
        const res = await api.post("/api/notes/", { title, content: contents });
        if (res.status === 201) {
            alert("Note created successfully");
            setTitle("");
            setContents("");
            getNotes(); // refresh the notes list
        } else {
            alert("Failed to create note");
        }
    } catch (err) {
        alert(err);
    }
};


    return (
        <div>
        <h2>Notes</h2>
        {notes.map((note) => <Note note={note} key={note.id} onDelete={deleteNote}/> )}

        <h2>Create a Note</h2>
        <form onSubmit={createNote}>
            <label htmlFor="title">Title:</label>
            <br />
            <input
            type="text"
            id="title"
            name="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            />
            <br />
            <label htmlFor="content">Content:</label>
            <br />
            <textarea
            id="content"
            name="content"
            value={contents}
            onChange={(e) => setContents(e.target.value)}
            required
            />
            <br />
            <button type="submit">Create Note</button>
        </form>
        </div>
    );
    }

    export default Home;
        