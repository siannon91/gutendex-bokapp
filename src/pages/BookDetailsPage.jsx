import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import { FavoritesContext } from "../context/FavoritesContext";
import API_BASE from "../config";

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

//fetch(`https://gutendex.com/books/${id}`)
    fetch(`${API_BASE}/books/${id}`)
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

  return (
    <div className="book-details">
      <h1>{book.title}</h1>
      <p>Forfatter: {authors}</p>
      <p>Nedlastinger: {book.download_count}</p>
      <p>Kategori: {categories}</p>
      <p>Språk: {languages}</p>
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
  );
}

export default BookDetailsPage;