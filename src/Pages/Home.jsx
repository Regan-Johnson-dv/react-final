import axios from "axios";
import React, { useEffect, useState } from "react"; 
import imgNotFound from "../assets/img-missing.png";
import { useOutletContext } from "react-router";

function Home() {
  const { search } = useOutletContext();
  const [movies, setMovies] = useState([]);
  const [sortBy, setSortBy] = useState("default"); 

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
    <>
      <main>
        <div className="controls">
          <p id="resultsInfo" className="resultsInfo"></p>
          <div>
            <label htmlFor="sortSelect">Sort:</label>
            <select
              id="sortSelect"
              value={sortBy} 
              onChange={(event) => setSortBy(event.target.value)} 
            >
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
            {sortedMovies.map((movie) => ( 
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