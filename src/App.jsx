import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router";

import "./App.css";
import Home from "./pages/Home";
import Play from "./pages/Play";
import End from "./pages/End";

const diffToNumChars = {
  easy: 5,
  medium: 10,
  hard: 15,
};

function App() {
  const [anime, setAnime] = useState({ title: "Title", genres: [], score: 0 });
  const [charList, setCharList] = useState([]);
  const [difficulty, setDifficulty] = useState("easy");
  const [hasWon, setHasWon] = useState(false);
  const animeId = "50416";

  const numChars = Math.min(charList.length, diffToNumChars[difficulty]);
  const usedChars = charList.slice(0, numChars);
  // sync with anime data
  useEffect(() => {
    const fetchAnime = async () => {
      const url = `https://api.jikan.moe/v4/anime/${animeId}/full`;

      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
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

  // sync with anime characters
  useEffect(() => {
    const fetchCharacters = async () => {
      const url = `https://api.jikan.moe/v4/anime/${animeId}/characters`;

      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        const data = result.data;

        const charInfoList = data.map((charObj) => {
          const id = charObj.character.mal_id;
          const name = charObj.character.name.split(",");
          const imgUrl = charObj.character.images.webp.image_url;
          const numFavorites = charObj.favorites;
          return {
            id,
            lastName: name[0],
            firstName: name.length >= 2 ? name[1] : null,
            imgUrl,
            numFavorites,
          };
        });
        charInfoList.sort((a, b) => b.numFavorites - a.numFavorites);
        setCharList([...charInfoList]);
      } catch (error) {
        console.error(error.message);
      }
    };

    fetchCharacters();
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
                usedChars={usedChars}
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
