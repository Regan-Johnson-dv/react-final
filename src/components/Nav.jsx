import { useState } from "react";
import Logo from "../assets/fes-logo.png";

function Nav({ setSearch }) {

    const [query, setQuery] = useState('')

    function submitSearch(event) {
        event.preventDefault()
        setSearch(query)
    }

    return (
    <>
      <nav>
        <div className="logo">
          <img src={Logo} alt="" className="logo__img" width="50px" />
          <div className="logo__title">
            <span>Simplified</span> Flix
          </div>
        </div>
        <form onSubmit={submitSearch}  className="search-form" id="searchForm">
          <div className="search-form__group">
            <input
              onChange={(event) => setQuery(event.target.value)}
              className="search-form__input"
              type="text"
              id="searchInput"
              placeholder="Search movies..."
              required
            />

            <button
              className="search-form__button"
              type="submit"
              aria-label="Search"
              onClick={submitSearch}
            >
              <svg
                className="search-form__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <circle cx="11" cy="11" r="7"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
          </div>
        </form>
      </nav>
    </>
  );
}

export default Nav;
