
import { useEffect, useState } from "react";
import BookCard from "./BookCard";

function BookGrid({ genreId, search }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams();

        if (genreId) params.append("genreId", genreId);
        if (search) params.append("search", search);

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/books?${params.toString()}`
        );

        if (!response.ok) {
          throw new Error("Failed to load books.");
        }

        const result = await response.json();

        setBooks(
          Array.isArray(result)
            ? result
            : result.data ?? result.books ?? []
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [genreId, search]);

  if (loading) return <p>Loading books...</p>;

  if (error) return <p>Error: {error}</p>;

  if (books.length === 0) {
    return <p>No books found. Try another search.</p>;
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookGrid;
