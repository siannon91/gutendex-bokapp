import { useState, useEffect } from "react";

function HomePage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://gutendex.com/books")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Noe gikk galt");
      }
      return response.json();
    })
    .then((data) => {
      setBooks(data.results);
      setLoading(false);
    })
    .catch((err) => {
      setError(err.message);
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Laster...</p>;
  if (error) return <p>Feil: {error}</p>;

  return (
    <div>
      <h1>Hjem</h1>
      <ul>
        {books.map((book) => (
          <li key={book.id}>{book.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default HomePage;