import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import BookCard from "../components/BookCard";
import { API_BASE, LIMIT, fromSearchDoc } from "../api/openLibrary";

function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search");
  const page = searchParams.get("page") || "1";
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrevious, setHasPrevious] = useState(false);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const query = search || "classics";
    const fields =
      "key,title,author_name,first_publish_year,edition_count,subject,cover_i";
    const url = `${API_BASE}/search.json?q=${encodeURIComponent(
      query
    )}&page=${page}&limit=${LIMIT}&fields=${fields}`;

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Noe gikk galt");
        }
        return response.json();
      })
      .then((data) => {
        const total = data.numFound ?? data.num_found ?? 0;
        setBooks(data.docs.map(fromSearchDoc));
        setHasNext(Number(page) * LIMIT < total);
        setHasPrevious(Number(page) > 1);
        setTotalPages(Math.max(1, Math.ceil(total / LIMIT)));
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [search, page]);

  function goToPage(newPage) {
    const params = {};
    if (search) {
      params.search = search;
    }
    params.page = newPage;
    setSearchParams(params);
  }

  if (loading) return <p className="status-message">Laster...</p>;
  if (error) return <p className="status-message error">Feil: {error}</p>;
  if (books.length === 0) {
    return (
      <div>
        <h1>Hjem</h1>
        <p className="status-message">Ingen bøker funnet.</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Hjem</h1>
      <div className="book-grid">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
      <div className="pagination">
          <button
            onClick={() => goToPage(Number(page) - 1)}
            disabled={!hasPrevious}
            aria-label="Forrige side"
          >
            ←
          </button>
          <span>Side {page}</span>
          <button
            onClick={() => goToPage(Number(page) + 1)}
            disabled={!hasNext}
            aria-label="Neste side"
          >
            →
          </button>
      </div>
    </div>
  );
}

export default HomePage;