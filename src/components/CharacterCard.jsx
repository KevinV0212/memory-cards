export default function CharacterCard({ character, handleClick }) {
  const altText = `${character.lastName + character.firstName}`;

  return (
    <button className="char-card" onClick={() => handleClick(character.id)}>
      <div className="char-card-body">
        <p>{character.lastName}</p>
        <img src={character.imgUrl} alt={altText} />
        <p>{character.firstName}</p>
      </div>
    </button>
  );
}
