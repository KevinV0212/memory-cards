import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router";

import "./App.css";
import Home from "./pages/Home";
import Play from "./pages/Play";
import End from "./pages/End";

function App() {
  const [anime, setAnime] = useState({ title: "Title", genres: [], score: 0 });
  const [difficulty, setDifficulty] = useState("easy");
  const [hasWon, setHasWon] = useState(false);
  const animeId = "50416";

  useEffect(() => {
    const fetchAnime = async () => {
      const url = `https://api.jikan.moe/v4/anime/${animeId}/full`;

      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        console.log(result);
        const data = result.data;

        const title = data.title;
        const genres = data.genres.map((genre) => genre.name);
        const score = data.score;

        setAnime({ title, genres, score });
      } catch (error) {
        console.error(error.message);
      }
    };
    fetchAnime();
  }, [animeId]);

  function changeDifficulty(difficulty) {
    setDifficulty(difficulty);
  }

  const triggerWin = () => setHasWon(true);
  const triggerLose = () => setHasWon(false);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            index
            element={
              <Home
                anime={anime}
                difficulty={difficulty}
                changeDifficulty={changeDifficulty}
              />
            }
          />
          <Route
            path="play"
            element={
              <Play
                difficulty={difficulty}
                triggerWin={triggerWin}
                triggerLose={triggerLose}
              />
            }
          />
          <Route
            path="end"
            element={
              <End anime={anime} difficulty={difficulty} hasWon={hasWon} />
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
