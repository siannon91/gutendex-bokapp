import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import BookCard from "../components/BookCard";
import API_BASE from "../config";

function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search");
  const page = searchParams.get("page") || "1";
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrevious, setHasPrevious] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(null);

    //let url = `https://gutendex.com/books?page=${page}`;
    let url = `${API_BASE}/books?page=${page}`;
    if (search) {
      url += `&search=${encodeURIComponent(search)}`;
    }

    fetch(url)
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
  }, [search, page]);

  function goToPage(newPage) {
    const params = {};
    if (search) {
      params.search = search;
    }
    params.page = newPage;
    setSearchParams(params);
  }

  if (loading) return <p>Laster...</p>;
  if (error) return <p>Feil: {error}</p>;

  return (
    <div>
      <h1>Hjem</h1>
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

export default HomePage;