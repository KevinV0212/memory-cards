import { Link } from "react-router";

import Logo from "../components/Logo";
import FooterBlock from "../components/FooterBlock";

export default function Play({ difficulty, triggerWin, triggerLose }) {
  return (
    <>
      <Logo />
      <main>
        Play Page: {difficulty}
        <div>
          <Link to="/end">
            <button onClick={triggerWin}>Win</button>
          </Link>
          <Link to="/end">
            <button onClick={triggerLose}>Lose</button>
          </Link>
        </div>
      </main>
      <footer>
        <FooterBlock />
      </footer>
    </>
  );
}
