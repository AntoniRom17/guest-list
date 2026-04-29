import { useState, useEffect } from "react";
import GuestList from "./GuestList";
import GuestDetails from "./GuestDetails";
import { fetchGuests } from "./api";

// Main application component
export default function App() {
  const [guests, setGuests] = useState([]);
  const [selectedGuestId, setSelectedGuestId] = useState(null);

  // Fetch guest list on initial render
  useEffect(() => {
    async function loadGuests() {
      const data = await fetchGuests();
      setGuests(data);
    }
    loadGuests();
  }, []);

  // Conditional rendering:
  // If no guest selected → show list
  // If guest selected → show details
  return (
    <div style={{ padding: "20px" }}>
      {selectedGuestId === null ? (
        <GuestList guests={guests} onSelect={setSelectedGuestId} />
      ) : (
        <GuestDetails
          id={selectedGuestId}
          onBack={() => setSelectedGuestId(null)}
        />
      )}
    </div>
  );
}
