import React from "react";
import NoteList from "../components/NoteList";
import { deleteNote, getArchivedNotes, unarchiveNote } from "../utils/localData";
import SearchNoteWrapper from "../components/SearchNote";

class ArchivePage extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      notes: getArchivedNotes(),
      keyword: '',
    };

    this.onDeleteHandler = this.onDeleteHandler.bind(this);
    this.onUnarchiveHandler = this.onUnarchiveHandler.bind(this);
    this.onSearchChange = this.onSearchChange.bind(this);
  }

  onDeleteHandler(id) {
    deleteNote(id);
    this.setState(() => ({
      notes: getArchivedNotes(),
    }));
  }

  onUnarchiveHandler(id) {
    unarchiveNote(id);
    this.setState(() => ({
      notes: getArchivedNotes(),
    }));
  }

  onSearchChange(keyword) {
    this.setState({ keyword });
  }

  render() {
    const filteredNotes = this.state.notes.filter((note) =>
      note.title.toLowerCase().includes(this.state.keyword.toLowerCase())
    );

    return (
      <div>
        <div className="search-bar">
          <SearchNoteWrapper search={this.onSearchChange} />
        </div>
        <div className="note-app__body">
          <NoteList notes={filteredNotes} onDelete={this.onDeleteHandler} onArchive={this.onUnarchiveHandler}/>
        </div>
      </div>
    );
  }
}

export default ArchivePage;
