import { useState, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import BookCard from "../components/BookCard";
import { API_BASE, LIMIT, fromSubjectWork } from "../api/openLibrary";
import Pagination from "../components/Pagination";

function CategoryPage() {
  const { kategori } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = searchParams.get("page") || "1";
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const offset = (Number(page) - 1) * LIMIT;
    const url = `${API_BASE}/subjects/${encodeURIComponent(
      kategori
    )}.json?limit=${LIMIT}&offset=${offset}`;

    fetch(url)
  //(`https://gutendex.com/books?topic=${encodeURIComponent(kategori)}&page=${page}`)
  //fetch(`${API_BASE}/books?topic=${encodeURIComponent(kategori)}&page=${page}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Noe gikk galt");
        }
        return response.json();
      })
      .then((data) => {
        setBooks(data.works.map(fromSubjectWork));
        setTotalPages(Math.max(1, Math.ceil(data.work_count / LIMIT)));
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

  if (loading) return <p className="status-message">Laster...</p>;
  if (error) return <p className="status-message error">Feil: {error}</p>;

  return (
    <div>
      <h1>Kategori: <span className="category-name">{kategori}</span></h1>
      <div className="book-grid">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={goToPage}  
      />
    </div>
  );
}

export default CategoryPage;