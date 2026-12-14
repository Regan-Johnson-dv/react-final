import logo from "./logo.svg";
import "./index.css";
import Nav from "./components/Nav";
import Layout from "./components/Layout";
import { Route, BrowserRouter as Router, Routes } from "react-router";
import Home from "./Pages/Home";
import { useState } from "react";
import MovieDetails from "./Pages/MovieDetails";

function App() {
  const [search, setSearch] = useState("");
  return (
    <>
    <main>
      <Router>
        <Routes>
          <Route element={<Layout search={search} setSearch={setSearch} />}>
            <Route path="/" element={<Home />} />
            <Route path=":id" element={<MovieDetails />} />
          </Route>
        </Routes>
      </Router>
    </main>
    </>
  );
}

export default App;
