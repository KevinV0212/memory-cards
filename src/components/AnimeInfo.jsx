import poster from "../assets/skip-to-loafer-poster.jpg";
import malIcon from "../assets/MAL-icon.svg";

export default function AnimeInfo({ anime }) {
  return (
    <div>
      <img src={poster} alt="Skip to loafer poster" height="300px" />
      <div>
        <h2>{anime.title}</h2>
        <p>{anime.genres.join(",")}</p>
        <a
          href="https://myanimelist.net/anime/50416/Skip_to_Loafer"
          target="_blank"
        >
          <img src={malIcon} height="50px" alt="my anime list logo" />
          <p>{anime.score}</p>
        </a>
      </div>
    </div>
  );
}
