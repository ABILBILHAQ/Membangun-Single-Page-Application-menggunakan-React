import React from "react";
import Navigation from "./Navigation";
import HomePage from "../pages/HomePage";
import AddNotePage from "../pages/AddNotePage";
import { Routes, Route } from "react-router-dom";
import ArchivePage from "../pages/ArchivePage";
import DetailNotePageWrapper from "../pages/DetailNotePage";
import NotFoundPage from "../pages/NotFoundPage";

function NoteApp() {
    return (
        <div className="note-app">
            <header className="note-app__header">
                <h1>Note App By.Bilhaq</h1>
                <Navigation />
            </header>
            <main>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/add" element={<AddNotePage />} />
                    <Route path="/archived" element={<ArchivePage/>} />
                    <Route path="/notes/:id" element={<DetailNotePageWrapper/>} />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </main>
        </div>
    )
}


export default NoteApp;
