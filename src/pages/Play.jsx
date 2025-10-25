import Logo from "../components/Logo";
import FooterBlock from "../components/FooterBlock";
import CharacterCard from "../components/CharacterCard";

const mitsumi = {
  lastName: "Iwakuara",
  firstName: "Mitsumi",
  imgUrl:
    "https://cdn.myanimelist.net/images/characters/16/509649.webp?s=01e5ec21d4598ecbc91203389ec4dc5b",
};
export default function Play({ difficulty, triggerWin, triggerLose }) {
  return (
    <>
      <Logo />
      <header>
        <button>Shuffle</button>
      </header>
      <main>
        Play Page: {difficulty}
        <div className="card-grid">
          <CharacterCard character={mitsumi} />
          <CharacterCard character={mitsumi} />
          <CharacterCard character={mitsumi} />
          <CharacterCard character={mitsumi} />
          <CharacterCard character={mitsumi} />
          <CharacterCard character={mitsumi} />
          <CharacterCard character={mitsumi} />
          <CharacterCard character={mitsumi} />
          <CharacterCard character={mitsumi} />
          <CharacterCard character={mitsumi} />
        </div>
      </main>
      <footer>
        <FooterBlock />
      </footer>
    </>
  );
}
