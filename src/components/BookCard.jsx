import { Link } from "react-router-dom";

function BookCard({ book }) {
  const author =
    book.authors.length > 0 ? book.authors[0].name : "Ukjent forfatter";

  return (
    <Link to={`/bok/${book.id}`} className="book-card">
      <h3>{book.title}</h3>
      <p>{author}</p>
    </Link>
  );
}

export default BookCard;