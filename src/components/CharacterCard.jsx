export default function CharacterCard({ character }) {
  const altText = `${character.lastName + character.firstName}`;

  return (
    <div className="char-card">
      <div className="char-card-body">
        <p>{character.lastName}</p>
        <img src={character.imgUrl} alt={altText} />
        <p>{character.firstName}</p>
      </div>
    </div>
  );
}
