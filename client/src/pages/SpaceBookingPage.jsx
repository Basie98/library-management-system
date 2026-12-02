import { useEffect, useState } from "react";

function SpaceBookingPage() {
  const [spaceId, setSpaceId] = useState("");
  const [spaces, setSpaces] = useState([]);
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const loadSpaces = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please log in to view available spaces.");
        return;
      }

      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/bookings/spaces`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Could not load spaces.");
        }

        setSpaces(data);
      } catch (error) {
        setMessage(error.message);
      }
    };

    loadSpaces();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    if (endTime <= startTime) {
      setMessage("End time must be later than start time.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please log in before submitting a booking.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/bookings`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            spaceId,
            date,
            startTime,
            endTime,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message)
            ? data.message.join(", ")
            : data.message || "Booking could not be submitted."
        );
      }

      setMessage("Your booking was submitted successfully!");
      setSpaceId("");
      setDate("");
      setStartTime("");
      setEndTime("");
    } catch (error) {
      setMessage(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="booking-page">
      <h1>Book a Library Space</h1>
      <p>Select a space and choose your booking time.</p>

      {message && <p role="status">{message}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="space">Select a space</label>
          <select
            id="space"
            value={spaceId}
            onChange={(event) => setSpaceId(event.target.value)}
            required
          >
            <option value="">Choose a space</option>
            {spaces.map((space) => (
              <option key={space.id} value={space.id}>
                {space.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="date">Booking date</label>
          <input
            id="date"
            type="date"
            value={date}
            min={new Date().toLocaleDateString("en-CA")}
            onChange={(event) => setDate(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="startTime">Start time</label>
          <input
            id="startTime"
            type="time"
            value={startTime}
            onChange={(event) => setStartTime(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="endTime">End time</label>
          <input
            id="endTime"
            type="time"
            value={endTime}
            onChange={(event) => setEndTime(event.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={isSubmitting || spaces.length === 0}>
          {isSubmitting ? "Submitting..." : "Continue with Booking"}
        </button>
      </form>
    </div>
  );
}

export default SpaceBookingPage;