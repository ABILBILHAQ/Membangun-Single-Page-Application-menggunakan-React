import React from 'react';
import PropTypes from 'prop-types';
import { useSearchParams } from 'react-router-dom';

// Wrapper agar class component bisa pakai hook
function SearchNoteWrapper(props) {
  const [searchParams, setSearchParams] = useSearchParams();
  const title = searchParams.get('title') || '';

  const changeSearchParams = (keyword) => {
    setSearchParams({ title: keyword });
    props.search(keyword);
  };

  return (
    <SearchNote
      {...props}
      defaultKeyword={title}
      updateKeyword={changeSearchParams}
    />
  );
}

class SearchNote extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      keyword: props.defaultKeyword || '',
    };

    this.onKeywordChangeHandler = this.onKeywordChangeHandler.bind(this);
  }

  onKeywordChangeHandler(event) {
    const value = event.target.value;

    this.setState({ keyword: value });
    this.props.updateKeyword(value); // langsung update URL dan pencarian
  }

  render() {
    return (
      <input
        type="text"
        placeholder="Search note by title"
        value={this.state.keyword}
        onChange={this.onKeywordChangeHandler}
      />
    );
  }
}

SearchNote.propTypes = {
  defaultKeyword: PropTypes.string,
  updateKeyword: PropTypes.func.isRequired,
  search: PropTypes.func.isRequired,
};

SearchNoteWrapper.propTypes = {
  search: PropTypes.func.isRequired,
};

export default SearchNoteWrapper;
