import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import BookCard from "../components/BookCard";

function FavoritesPage() {
  const { favorites } = useContext(FavoritesContext);

  if (favorites.length === 0) {
    return (
      <div>
        <h1>Favoritter</h1>
        <p>Du har ingen favorittbøker ennå.</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Favoritter</h1>
      <div className="book-grid">
        {favorites.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

export default FavoritesPage;