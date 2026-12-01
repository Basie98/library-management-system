
import { Link } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

function BookCard({ book }) {
  const { readingList, addBook, removeBook } = useReadingList();

  const isInReadingList = readingList.some(
    (item) => item.id === book.id
  );

  const handleReadingList = () => {
    if (isInReadingList) {
      removeBook(book.id);
    } else {
      addBook(book);
    }
  };

  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p>Author: {book.author}</p>
      <p>ISBN: {book.isbn}</p>
      <p>Total copies: {book.totalCopies}</p>
      <p>Genre: {book.genre?.name ?? "Not specified"}</p>

      <button onClick={handleReadingList}>
        {isInReadingList
          ? "Remove from Reading List"
          : "Add to Reading List"}
      </button>

      <br />

      <Link to={`/books/${book.id}`}>
        View Details
      </Link>
    </div>
  );
}

export default BookCard;
