import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import { FavoritesContext } from "../context/FavoritesContext";
import { API_BASE, fromSearchDoc, getCoverUrl } from "../api/openLibrary";
import bookmark from "../assets/favoritt.png";

function BookDetailsPage() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addFavorite, removeFavorite, isFavorite } =
    useContext(FavoritesContext);
  const [coverStep, setCoverStep] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setCoverStep(0);

    const fields = "key,title,author_name,first_publish_year,edition_count,subject,cover_i";
    const query = encodeURIComponent(`key:/works/${id}`);
    const url = `${API_BASE}/search.json?q=${query}&fields=${fields}`;


    fetch(url)
    //(`https://gutendex.com/books/${id}`)
    //fetch(`${API_BASE}/books/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Noe gikk galt");
        }
        return response.json();
      })
      .then((data) => {
        if (data.docs.length === 0) {
          throw new Error("Fant ikke boken");
        }
        setBook(fromSearchDoc(data.docs[0]));
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Laster...</p>;
  if (error) return <p>Feil: {error}</p>;

  const categories =
    book.subjects.length > 0 ? book.subjects.join(", ") : "Ingen kategori";
  const coverUrl = getCoverUrl(book.coverId, "L");
  const bookLink = `${API_BASE}/works/${book.id}`;

  return (
    <div className="book-details">
      <div className="open-book">
        <div className="page page-left">
          {coverUrl && coverStep === 0 ? (
            <img
              src={coverUrl}
              alt={`Omslag til ${book.title}`}
              onError={() => setCoverStep(1)}
            />
          ) : (
            <div className="no-cover">Ingen omslag</div>
          )}
        </div>
        <div className="page page-right">
          <h1>{book.title}</h1>
          <p>Forfatter: {book.author}</p>
          <p>Første utgivelsesår: {book.year ?? "Ukjent"}</p>
          <p>Kategori: {categories}</p>
          <p>Antall utgaver: {book.editions ?? "Ukjent"}</p>
        </div>
        {isFavorite(book.id) && (
          <img className="bookmark" src={bookmark} alt="Favoritt" />
        )}
      </div>

      <div className="book-actions">
          <a href={bookLink} target="_blank" rel="noreferrer">
            Se boka på Open Library
          </a>
        {isFavorite(book.id) ? (
          <button onClick={() => removeFavorite(book.id)}>
            Fjern fra Favoritter
          </button>
        ) : (
          <button onClick={() => addFavorite(book)}>
            Legg til i Favoritter
          </button>
        )}
      </div>
    </div>
  );
}

export default BookDetailsPage;