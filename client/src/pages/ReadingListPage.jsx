
import { useState } from "react";
import { Link } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

function ReadingListPage() {
  const { readingList, removeBook, clearList } = useReadingList();
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleBorrowRequest = async () => {
    setMessage("");

    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please log in before submitting a borrow request.");
      return;
    }

    if (readingList.length === 0) {
      setMessage("Your reading list is empty.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/borrow-requests`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            bookIds: readingList.map((book) => book.id),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message)
            ? data.message.join(", ")
            : data.message || "Could not submit borrow request."
        );
      }

      setMessage("Your borrow request was submitted successfully!");
      clearList();
    } catch (error) {
      setMessage(error.message || "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="home-page">
      <h1>My Reading List</h1>
      <p>Review the books you want to borrow from the library.</p>

      {message && <p role="status">{message}</p>}

      {readingList.length === 0 ? (
        <p>Your reading list is empty. Add some books from the catalogue.</p>
      ) : (
        <>
          <div className="book-grid">
            {readingList.map((book) => (
              <div className="book-card" key={book.id}>
                <h3>{book.title}</h3>
                <p>Author: {book.author}</p>
                <p>ISBN: {book.isbn}</p>

                <button onClick={() => removeBook(book.id)}>
                  Remove Book
                </button>
              </div>
            ))}
          </div>

          <button onClick={clearList}>
            Clear Reading List
          </button>

          <button
            onClick={handleBorrowRequest}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit Borrow Request"}
          </button>
        </>
      )}

      {!localStorage.getItem("token") && (
        <p>
          <Link to="/login">Log in</Link> to submit a borrow request.
        </p>
      )}
    </main>
  );
}

export default ReadingListPage;
