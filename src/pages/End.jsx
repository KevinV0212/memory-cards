import { Link } from "react-router";

import Logo from "../components/Logo";
import AnimeInfo from "../components/AnimeInfo";
import FooterBlock from "../components/FooterBlock";

export default function End({ anime, difficulty, hasWon }) {
  const endMessage = `You ${
    hasWon ? "cleared" : "were so close to clearing"
  } ${difficulty} mode. I hope you had a good time.`;
  const playBtnText = `${hasWon ? "Play" : "Try"} Again?`;

  return (
    <>
      <Logo />
      <main>
        <header>
          <h1 className="heading">Thanks for playing</h1>
          <p>{endMessage}</p>
        </header>
        <nav>
          <div>
            <p>
              If you are curious about the project, here are some links to visit
            </p>
            <ul>
              <li>
                <a href="">Code</a>
              </li>
              <li>
                <a href="">Design</a>
              </li>
              <li>
                <a href="">Social</a>
              </li>
            </ul>
          </div>
          <Link to="/play">
            <button>{playBtnText}</button>
          </Link>
          <Link to="/">
            <button>Return to Main Menu</button>
          </Link>
        </nav>
        <section>
          {/* More info */}
          <p>
            If it made you curious about “Skip to Loafer”, definitely give it a
            watch
          </p>
          <AnimeInfo anime={anime} />
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/yU7AJxVOZKQ?si=ts9NtzoG-QOix0G5"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </section>
      </main>
      <footer>
        <FooterBlock />
      </footer>
    </>
  );
}
