import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import Container from "../Container/Container.jsx";
import Logo from "../Logo.jsx";

const linkStyle = { color: "var(--text-secondary, #806C73)" };
const linkClass =
  "text-sm font-medium transition-colors hover:text-[var(--accent)] focus-visible:text-[var(--accent)] focus-visible:outline-none";

function Footer() {
  const user = useSelector((state) => state.auth.user);


  return (
    <footer
      className="mt-16 border-t"
      style={{
        background: "var(--footer-bg, #FFF1F4)",
        borderColor: "var(--border, #EAD9DE)",
      }}
    >
      <Container>
        <div className="flex flex-col items-center  py-4 sm:flex-row sm:justify-center">
       
          <Link to="/" className="flex items-center gap-2.5" aria-label="CineTrack home">
            <Logo size={42} />
            <span
              className="text-2xl font-bold tracking-tight"
              style={{ color: "var(--text-main, #25171C)" }}
            >
              Cine<span style={{ color: "var(--accent, #A92E4D)" }}>Track</span>
            </span>
          </Link>
        </div>

        {/* Bottom line */}
        <div
          className="border-t py-4 text-center text-xs"
          style={{
            borderColor: "var(--border, #EAD9DE)",
            color: "var(--text-secondary, #806C73)",
          }}
        >
          © {new Date().getFullYear()} CineTrack · Search, watch, remember.
        </div>
      </Container>
    </footer>
  );
}

export default Footer;