import React, { use } from "react";
import { useParams } from "react-router-dom";
import { getNote } from "../utils/localData";
import NoteDetail from "../components/NoteDetail";
import PropTypes from "prop-types";

function DetailNotePageWrapper() {
    const { id } = useParams();
    console.log("Param Id", useParams());   
    return <DetailNotePage id={id} />;
}
class DetailNotePage extends React.Component {
    constructor(props) {
        super(props);
        console.log("Props id", props.id);
        this.state = {
            note: getNote(props.id),
        };
    }


    render() {
        if (!this.state.note) {
            return <p>Note not found</p>;
        }

        return (
            <section>
                <NoteDetail {...this.state.note} />
            </section>
        );
    }
}

DetailNotePage.propTypes = {
    id: PropTypes.string.isRequired,
};

export default DetailNotePageWrapper;