import axios from "axios";
import React, { useCallback, useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router";

function MovieCard({ sortBy }) {
  const { search } = useOutletContext();
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [failedPosters, setFailedPosters] = useState([]);

  const getMovies = useCallback(async () => {
    setIsLoading(true);

    try {
      const { data } = await axios.get(
        `https://www.omdbapi.com/?tt3896198&apikey=f473479b&s=${search || "spiderman"}`,
      );
      setMovies(data.Search || []);
    } finally {
      setIsLoading(false);
    }
  }, [search]);

  useEffect(() => {
    getMovies();
  }, [getMovies]);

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
      <div className="movies-grid" id="moviesGrid" aria-busy={isLoading}>
        {isLoading ? (
          new Array(10).fill(null).map((_, index) => (
            <div
              key={index}
              className="movie-card--skeleton"
              aria-hidden="true"
            >
              <div className="movie-card__img--skeleton"></div>
              <div className="movie-card__title--skeleton"></div>
              <div className="movie-card__year--skeleton"></div>
            </div>
          ))
        ) : sortedMovies.length === 0 ? (
          <div className="no-results">
            <h2 className="no-results__title">
              No matches found
            </h2>
            <p className="no-results__para">no matches for {search}</p>
          </div>
        ) : (
          sortedMovies.map((movie) => {
            const posterUrl =
              movie.Poster && movie.Poster !== "N/A" ? movie.Poster : null;
            const posterFailed =
              posterUrl && failedPosters.includes(posterUrl);

            return (
              <div key={movie.imdbID} className="movie-card">
                {!posterUrl || posterFailed ? (
                  <div className="movie-card__poster-placeholder">
                    Movie Poster Not Available
                  </div>
                ) : (
                  <Link to={`/${movie.imdbID}`}>
                  <img
                    src={posterUrl}
                    alt={`${movie.Title} poster`}
                    onError={() =>
                      setFailedPosters((current) =>
                        current.includes(posterUrl)
                    ? current
                    : [...current, posterUrl],
                  )
                }
                className="movie-card__img"
                />
                </Link>
                )}
                <h2 className="movie-card__title">{movie.Title}</h2>
                <p className="movie-card__year">{movie.Year}</p>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default MovieCard;
