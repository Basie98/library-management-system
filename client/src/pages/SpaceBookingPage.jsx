
import { useState } from "react";

function SpaceBookingPage() {
  const [space, setSpace] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("");

    if (endTime <= startTime) {
      setMessage("End time must be later than start time.");
      return;
    }

    setMessage("Your booking details are ready for submission.");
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
            value={space}
            onChange={(event) => setSpace(event.target.value)}
            required
          >
            <option value="">Choose a space</option>
            <option value="Study Room 1">Study Room 1</option>
            <option value="Study Room 2">Study Room 2</option>
            <option value="Computer Station">Computer Station</option>
            <option value="Quiet Study Area">Quiet Study Area</option>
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

        <button type="submit">Continue with Booking</button>
      </form>
    </div>
  );
}

export default SpaceBookingPage;
