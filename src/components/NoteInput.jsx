import React from "react";
import PropTypes from "prop-types";


class NoteInput extends React.Component {

    constructor(props) {
        super(props);

        this.state = {
            title: "",
            body: "",
        }

        this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
        this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
        this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
    }

    onTitleChangeEventHandler(event) {
        this.setState(() => {
            return {
                title: event.target.value,
            }
        })
    }

    onBodyChangeEventHandler(event) {
        this.setState(() => {
            return {
                body: event.target.value,
            }
        })
    }

    onSubmitEventHandler(event) {
        event.preventDefault();
        this.props.addNote(this.state);
        this.setState(() => {
            return {
                title: "",
                body: "",
            }
        })

    }
    render() {
        const sisaKarakter = 50 - this.state.title.length;
        return (
            <div className="note-input">
            <h2>Buat Catatan</h2>
            <form onSubmit={this.onSubmitEventHandler}>
                {sisaKarakter < 0 ? (
                    <p className="note-input__title__warning" style={{ color: "red" }}>
                    Judul melewati batas
                    </p>
                ) : (
                    <p className="note-input__title__char-limit">
                    Sisa karakter: {sisaKarakter}
                    </p>
                )}
                <input type="text" placeholder="Tambahkan judul" className="note-input__title" 
                value={this.state.title}  
                onChange={this.onTitleChangeEventHandler}/>
                <textarea type="text" placeholder="Tambahkan judul" className="note-input__body" 
                value={this.state.body}
                onChange={this.onBodyChangeEventHandler}></textarea>
                <button type="submit">Buat</button>
            </form>              
            </div>


        )
    }
}

NoteInput.propTypes = {
    addNote: PropTypes.func.isRequired,
};


export default NoteInput;