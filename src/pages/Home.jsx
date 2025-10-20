import React, { useEffect } from "react";
import FooterBlock from "../components/FooterBlock";
import Logo from "../components/Logo";
export default function Home() {
  return (
    <>
      <Logo />
      <main>
        <header>
          <h1 class="heading">Memory Cards</h1>
          <p>Test your memory with this “Skip and Loafer” themed card game.</p>
          <h2 class="subheading">How to play:</h2>
          <p>
            Select as many characters as you can without selecting the same
            character twice.
          </p>
        </header>
        <nav>
          <div>
            <h1 class="heading">Choose your difficulty</h1>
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
          <h1 class="heading">Learn About the Show</h1>
          <div>
            <img src="" alt="Skip to loafer poster" />
            <div>
              <h2>Skip to Loafer</h2>
              <p>Genre</p>
              <a
                href="https://myanimelist.net/anime/50416/Skip_to_Loafer"
                target="_blank"
              >
                <img src="" alt="my anime list logo" />
                <p>rating</p>
              </a>
            </div>
          </div>
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/yU7AJxVOZKQ?si=ts9NtzoG-QOix0G5"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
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
