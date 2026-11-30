import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <Link to="/">Gutendex Bokapp</Link>
      <input type="text" placeholder="Søk etter boktittel" />
      <button>Kategorier</button>
      <Link to="/favoritter">Favoritter</Link>
    </header>
  );
}

export default Header;