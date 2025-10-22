import Logo from "../components/Logo";
import FooterBlock from "../components/FooterBlock";

export default function Play({ difficulty }) {
  return (
    <>
      <Logo />
      <main>Play Page: {difficulty}</main>
      <footer>
        <FooterBlock />
      </footer>
    </>
  );
}
