import { useEffect, useState } from "react";
import "./App.css";
import Home from "./pages/Home";

function App() {
  const [anime, setAnime] = useState({ title: "Title", genres: [], score: 0 });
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
  return (
    <>
      <Home anime={anime} />
    </>
  );
}

export default App;
