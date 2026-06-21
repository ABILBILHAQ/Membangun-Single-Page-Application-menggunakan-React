import React from "react";
import NoteList from "../components/NoteList";
import { deleteNote, getActiveNotes, archiveNote } from "../utils/localData";
import SearchNoteWrapper from "../components/SearchNote";

class HomePage extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      notes: getActiveNotes(),
      keyword: '',
    };

    this.onDeleteHandler = this.onDeleteHandler.bind(this);
    this.onArchiveHandler = this.onArchiveHandler.bind(this);
    this.onSearchChange = this.onSearchChange.bind(this);
  }

  onDeleteHandler(id) {
    deleteNote(id);
    this.setState({
      notes: getActiveNotes(),
    });
  }

  onArchiveHandler(id) {
    archiveNote(id);
    this.setState({
      notes: getActiveNotes(),
    });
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
          <NoteList
            notes={filteredNotes}
            onDelete={this.onDeleteHandler}
            onArchive={this.onArchiveHandler}
          />
        </div>
      </div>
    );
  }
}

export default HomePage;
