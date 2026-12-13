import axios from "axios";
import React, { useEffect, useState } from "react";
import imgNotFound from "../assets/img-missing.png";
import { useOutletContext } from "react-router";
function Home() {
  const { search } = useOutletContext();

  const [movies, setMovies] = useState([]);

  function Sort(filter) {
    if (filter === "a-z") {
        setMovies(movies.sort())
    }
  }

  async function getMovies() {
    const { data } = await axios.get(
      `http://www.omdbapi.com/?tt3896198&apikey=f473479b&s=${search || "spiderman"}`,
    );
    setMovies(data.Search || []);
  }

  
  useEffect(() => {
    getMovies();
  }, [search]);

  

  return (
    <>
      <main>
        <div className="controls">
          <p id="resultsInfo" className="resultsInfo"></p>
          <div>
            <label htmlFor="sortSelect">Sort:</label>
            <select id="sortSelect" onChange={(event) => Sort(event.target.value)}>
              <option value="default">Default</option>
              <option value="a-z">A - Z</option>
              <option value="z-a">Z - A</option>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>
        </div>
        <div className="movies__wrapper">
          <i className="fas fa-spinner loading--spinner"></i>
          <div className="movies-grid" id="moviesGrid">
            {movies.map((movie) => (
              <div key={movie.imdbID} className="movie-card">
                <img
                  src={
                    movie.Poster && movie.Poster !== "N/A"
                      ? movie.Poster
                      : imgNotFound
                  }
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = imgNotFound;
                  }}
                  className="movie-card__img"
                />
                <h2 className="movie-card__title">{movie.Title}</h2>
                <p className="movie-card__year">{movie.Year}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}

export default Home;
