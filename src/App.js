import logo from "./logo.svg";
import "./index.css";
import Nav from "./components/Nav";
import Layout from "./components/Layout";
import { Route, BrowserRouter as Router, Routes } from "react-router";
import Home from "./Pages/Home";
import { useState } from "react";

function App() {
  const [search, setSearch] = useState("");
  return (
    <>
      <Router>
        <Routes>
          <Route element={<Layout search={search} setSearch={setSearch} />}>
            <Route path="/" element={<Home />} />
          </Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
