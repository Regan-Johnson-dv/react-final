import React, { useState } from "react";
import MovieCard from "../components/ui/MovieCard";

function Home() {
  const [sortBy, setSortBy] = useState("default");

  return (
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
      <MovieCard sortBy={sortBy} />
    </main>
  );
}

export default Home;
