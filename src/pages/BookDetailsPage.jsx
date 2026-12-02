import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import { FavoritesContext } from "../context/FavoritesContext";
import API_BASE from "../config";
import bookmark from "../assets/favoritt.png";

function BookDetailsPage() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addFavorite, removeFavorite, isFavorite } =
    useContext(FavoritesContext);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(`https://gutendex.com/books/${id}`)
    //fetch(`${API_BASE}/books/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Noe gikk galt");
        }
        return response.json();
      })
      .then((data) => {
        setBook(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Laster...</p>;
  if (error) return <p>Feil: {error}</p>;

  const authors =
    book.authors.length > 0
      ? book.authors.map((author) => author.name).join(", ")
      : "Ukjent forfatter";

  const categories =
    book.bookshelves.length > 0 ? book.bookshelves.join(", ") : "Ingen kategori";

  const languages = book.languages.join(", ");
  const readLink = book.formats["text/html"];
  const coverUrl = `https://picsum.photos/seed/${book.id}/300/450`;

  return (
    <div className="book-details">
      <div className="open-book">
        <div className="page page-left">
          <img src={coverUrl} alt={`Omslag til ${book.title}`} />
        </div>
        <div className="page page-right">
          <h1>{book.title}</h1>
          <p>Forfatter: {authors}</p>
          <p>Nedlastinger: {book.download_count}</p>
          <p>Kategori: {categories}</p>
          <p>Språk: {languages}</p>
        </div>
        {isFavorite(book.id) && (
          <img className="bookmark" src={bookmark} alt="Favoritt" />
        )}
      </div>
      <div className="book-actions">
        {readLink && (
          <a href={readLink} target="_blank" rel="noreferrer">
            Les boka
          </a>
        )}
        {isFavorite(book.id) ? (
          <button onClick={() => removeFavorite(book.id)}>
            Fjern fra Favoritter
          </button>
        ) : (
          <button onClick={() => addFavorite(book)}>Legg til i Favoritter</button>
        )}
      </div>
    </div>
  );
}

export default BookDetailsPage;