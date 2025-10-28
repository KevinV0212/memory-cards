import { useState } from "react";
import { useNavigate } from "react-router";

import Logo from "../components/Logo";
import FooterBlock from "../components/FooterBlock";
import CharacterCard from "../components/CharacterCard";

export default function Play({ difficulty, usedChars, setHasWon }) {
  const [score, setScore] = useState(0);
  const [clickedChars, setClickedChars] = useState(new Set());
  let navigate = useNavigate();

  const handleCardClick = (charId) => {
    if (clickedChars.has(charId)) {
      handleLose();
      return;
    }

    const newScore = score + 1;

    if (newScore == usedChars.length) {
      handleWin();
      return;
    }

    setScore(newScore);
    setClickedChars((oldChars) => {
      let newSet = new Set(oldChars);
      newSet.add(charId);
      return newSet;
    });
  };

  const handleWin = () => {
    setHasWon(true);
    navigate("/end");
  };
  const handleLose = () => {
    setHasWon(false);
    navigate("/end");
  };

  return (
    <>
      <Logo />
      <header>
        <button>Shuffle</button>
        <p>
          Remaining Cards: {score}/{usedChars.length}
        </p>
      </header>
      <main>
        <div className="board-wrapper">
          <div className="board">
            {usedChars.map((character) => (
              <CharacterCard
                character={character}
                key={character.id}
                handleClick={handleCardClick}
              />
            ))}
          </div>
        </div>
      </main>
      <footer>
        <FooterBlock />
      </footer>
    </>
  );
}
