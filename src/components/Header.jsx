import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();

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
      <Link to="/">Gutendex Bokapp</Link>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Søk etter boktittel"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
        <button type="submit">Søk</button>
      </form>
      <button type="button">Kategorier</button>
      <Link to="/favoritter">Favoritter</Link>
    </header>
  );
}

export default Header;