import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <Link to={`/bok/${book.id}`} className="book-card">
      <h3>{book.title}</h3>
      <p>{book.author}</p>
    </Link>
  );
}

export default BookCard;