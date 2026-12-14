import axios from "axios";
import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import imgNotFound from "../../assets/img-missing.png";

function MovieCard({ sortBy }) {
  const { search } = useOutletContext();
  const [movies, setMovies] = useState([]);

  async function getMovies() {
    const { data } = await axios.get(
      `http://www.omdbapi.com/?tt3896198&apikey=f473479b&s=${search || "spiderman"}`,
    );
    setMovies(data.Search || []);
  }

  useEffect(() => {
    getMovies();
  }, [search]);

  function getSortedMovies() {
    const list = [...movies];

    if (sortBy === "a-z") {
      return list.sort((a, b) => a.Title.localeCompare(b.Title));
    }
    if (sortBy === "z-a") {
      return list.sort((a, b) => b.Title.localeCompare(a.Title));
    }
    if (sortBy === "newest") {
      return list.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
    }
    if (sortBy === "oldest") {
      return list.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
    }

    return list;
  }

  const sortedMovies = getSortedMovies();

  return (
    <div className="movies__wrapper">
      <i className="fas fa-spinner loading--spinner"></i>
      <div className="movies-grid" id="moviesGrid">
        {sortedMovies.length === 0 ? (
          <div className="no-results">
            <h2 className="no-results__title">
              No matches found
            </h2>
            <p className="no-results__para">no matches for {search}</p>
          </div>
        ) : (
          sortedMovies.map((movie) => (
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
          ))
        )}
      </div>
    </div>
  );
}

export default MovieCard;
