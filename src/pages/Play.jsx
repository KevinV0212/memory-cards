import Logo from "../components/Logo";
import FooterBlock from "../components/FooterBlock";
import CharacterCard from "../components/CharacterCard";

export default function Play({
  difficulty,
  usedChars,
  triggerWin,
  triggerLose,
}) {
  return (
    <>
      <Logo />
      <header>
        <button>Shuffle</button>
      </header>
      <main>
        Play Page: {difficulty}
        <div className="card-grid">
          {usedChars.map((character) => (
            <CharacterCard character={character} key={character.id} />
          ))}
        </div>
      </main>
      <footer>
        <FooterBlock />
      </footer>
    </>
  );
}
