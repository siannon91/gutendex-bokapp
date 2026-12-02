import { Link } from "react-router-dom";

function FloatingButtons() {
    function scrollToTop() {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    return (
        <div className="floating-buttons">
        <Link to="/" aria-label="Til startsiden" title="Til startsiden">
            ⌂
        </Link>
        <button onClick={scrollToTop} aria-label="Til toppen" title="Til toppen">
            ↑
        </button>
        </div>
    );
}

export default FloatingButtons;