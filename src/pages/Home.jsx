import React, { useEffect } from "react";
import FooterBlock from "../components/FooterBlock";
import Logo from "../components/Logo";
import AnimeInfo from "../components/AnimeInfo";

export default function Home({ anime }) {
  return (
    <>
      <Logo />
      <main>
        <header>
          <h1 className="heading">Memory Cards</h1>
          <p>Test your memory with this “Skip and Loafer” themed card game.</p>
          <h2 className="subheading">How to play:</h2>
          <p>
            Select as many characters as you can without selecting the same
            character twice.
          </p>
        </header>
        <nav>
          <div>
            <h1 className="heading">Choose your difficulty</h1>
            <div className="btnGroup">
              <button className="btn">Easy</button>
              <button className="btn">Medium</button>
              <button className="btn">Hard</button>
            </div>
          </div>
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
        </nav>
        <section>
          {/* More info */}
          <h1 className="heading">Learn About the Show</h1>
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
      {/* Title Subtitle Instructions Difficulty select Socials code deisng Social
      Learn About the show Poster Mal score (api) Video <Iframe></Iframe> */}
    </>
  );
}
