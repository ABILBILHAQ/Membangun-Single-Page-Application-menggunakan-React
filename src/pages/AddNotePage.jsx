import React from "react";
import { addNote } from "../utils/localData";
import NoteInput from "../components/NoteInput";
import { useNavigate } from "react-router-dom";

function AddNotePage() {
    const navigate = useNavigate();

    function onAddNoteHandler(note) {
        addNote(note);
        navigate("/");
    }

    return (
        <div className="add-note-page">
            <h2>Tambah Catatan</h2>
            <NoteInput addNote={onAddNoteHandler} />
        </div>
    )
}



export default AddNotePage;