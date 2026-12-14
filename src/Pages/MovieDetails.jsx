import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

function MovieDetails() {
  const { id } = useParams();

  const [details, setDetails] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchMovieDetails() {
      setIsLoading(true);

      try {
        const { data } = await axios.get(
          `https://www.omdbapi.com/?tt3896198&apikey=f473479b&i=${id}`,
        );
        setDetails([data]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchMovieDetails();
  }, [id]);
  return (
    <div className="movie-details__container">
      <div className="movie-details__back">
        <Link className="movie-details__back-link" to={"/"}>
          ← Back
        </Link>
      </div>
      {isLoading ? (
        <div className="movie-details__content" aria-hidden="true">
          <div className="movie-details__poster--wrapper">
            <div className="movie-details__poster--skeleton"></div>
            <div className="movie-details__info--skeleton">
              <div className="movie-details__title--skeleton"></div>
              <div className="movie-details__info-line--skeleton"></div>
              <div className="movie-details__info-line--skeleton"></div>
              <div className="movie-details__info-line--skeleton"></div>
            </div>
          </div>
          <div className="movie-details__text--wrapper">
            {new Array(6).fill(null).map((_, index) => (
              <div key={index} className="movie-details__detail--skeleton">
                <div className="movie-details__detail-title--skeleton"></div>
                <div className="movie-details__detail-text--skeleton"></div>
                <div className="movie-details__detail-text--skeleton"></div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        details.map((detail) => (
          <div key={id} className="movie-details__content">
            <div className="movie-details__poster--wrapper">
              <img className="movie-details__poster" alt={detail.Title} src={detail.Poster} />
              <div className="movie-details__info">
                <h1 className="movie-details__title">{detail.Title}</h1>
                <p className="movie-details__year">
                  <strong>Year:</strong> {detail.Year}
                </p>
                <p className="movie-details__rating">
                  <strong>Rating:</strong>
                  {detail.Rated}
                </p>
                <p className="movie-details__released">
                  <strong>Released:</strong> {detail.Released}
                </p>
              </div>
            </div>
            <div className="movie-details__text--wrapper">
              <div className="movie-details__detail">
                <h3>Genre</h3>
                <p>{detail.Genre}</p>
              </div>
              <div className="movie-details__detail">
                <h3>Writer</h3>
                <p>{detail.Writer}</p>
              </div>
              <div className="movie-details__detail">
                <h3>Actors</h3>
                <p>{detail.Actors}</p>
              </div>
              <div className="movie-details__detail">
                <h3>Plot</h3>
                <p>{detail.Plot}</p>
              </div>
              <div className="movie-details__detail">
                <h3>Language</h3>
                <p>{detail.Language}</p>
              </div>
              <div className="movie-details__detail">
                <h3>Awards</h3>
                <p>{detail.Awards}</p>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default MovieDetails;
