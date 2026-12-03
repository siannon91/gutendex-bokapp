import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import categories from "../data/categories";

function Header() {
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleClickOutside);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    const text = searchText.trim();
    if (text === "") {
      navigate("/");
    } else {
      navigate(`/?search=${encodeURIComponent(text)}`);
    }
  }

  return (
    <header>
      <Link to="/">BOKapp</Link>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Søk etter boktittel"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
        <button type="submit">Søk</button>
      </form>
      
      <div className="categories" ref={menuRef}>
        <button type="button" onClick={() => setMenuOpen(!menuOpen)}>
          Kategorier ▾
        </button>
        {menuOpen && (
          <ul>
            {categories.map((category) => (
              <li key={category}>
                <Link
                  to={`/kategori/${category.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Link to="/favoritter">Favoritter</Link>
    </header>
  );
}

export default Header;