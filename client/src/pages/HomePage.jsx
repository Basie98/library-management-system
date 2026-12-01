
import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import BookGrid from "../components/BookGrid";

function HomePage() {
  const [search, setSearch] = useState("");
  const [genreId, setGenreId] = useState("");
  const [genres, setGenres] = useState([]);
  const [genreError, setGenreError] = useState("");

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/genres`
        );

        if (!response.ok) {
          throw new Error("Could not load genres.");
        }

        const data = await response.json();
        setGenres(Array.isArray(data) ? data : data.data ?? []);
      } catch (err) {
        setGenreError(err.message);
      }
    };

    fetchGenres();
  }, []);

  return (
    <main className="home-page">
      <h1>Library Book Catalogue</h1>
      <p>Discover and explore books in our library.</p>

      <div className="filters">
        <SearchBar onSearch={setSearch} />

        <select
          value={genreId}
          onChange={(e) => setGenreId(e.target.value)}
        >
          <option value="">All Genres</option>

          
{genres.map((genre) => (
  <option key={genre.id} value={genre.id}>
    {genre.name}
  </option>
))}
</select>

      </div>

      {genreError && <p>{genreError}</p>}

      <BookGrid genreId={genreId} search={search} />
    </main>
  );
}

export default HomePage;
