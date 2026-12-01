import { useState, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import BookCard from "../components/BookCard";
import API_BASE from "../config";

function CategoryPage() {
  const { kategori } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = searchParams.get("page") || "1";
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrevious, setHasPrevious] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(null);

  //fetch(`https://gutendex.com/books?topic=${encodeURIComponent(kategori)}&page=${page}`)
  fetch(
  `${API_BASE}/books?topic=${encodeURIComponent(kategori)}&page=${page}`
  )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Noe gikk galt");
        }
        return response.json();
      })
      .then((data) => {
        setBooks(data.results);
        setHasNext(data.next !== null);
        setHasPrevious(data.previous !== null);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [kategori, page]);

  function goToPage(newPage) {
    setSearchParams({ page: newPage });
  }

  if (loading) return <p>Laster...</p>;
  if (error) return <p>Feil: {error}</p>;

  return (
    <div>
      <h1>Kategori: {kategori}</h1>
      <div className="book-grid">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
      <div className="pagination">
        {hasPrevious && (
          <button onClick={() => goToPage(Number(page) - 1)}>Forrige</button>
        )}
        <span>Side {page}</span>
        {hasNext && (
          <button onClick={() => goToPage(Number(page) + 1)}>Neste</button>
        )}
      </div>
    </div>
  );
}

export default CategoryPage;