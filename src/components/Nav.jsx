import Logo from "../assets/fes-logo.png";

function Nav({ setSearch }) {
  return (
    <>
      <nav>
        <div class="logo">
          <img src={Logo} alt="" class="logo__img" width="50px" />
          <div class="logo__title">
            <span>Simplified</span> Flix
          </div>
        </div>
        <form class="search-form" id="searchForm">
          <div class="search-form__group">
            <input
              // onSubmit={Search}
              class="search-form__input"
              type="text"
              id="searchInput"
              placeholder="Search movies..."
              required
            />

            <button
              class="search-form__button"
              type="submit"
              aria-label="Search"
            >
              <svg
                class="search-form__icon"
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
