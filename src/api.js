// Base URL for the FSA CRUD API
const API_URL = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";

// Fetch all guests
export async function fetchGuests() {
  const response = await fetch(`${API_URL}/guests`);
  const result = await response.json();
  return result.data; // API returns { data: [...] }
}

// Fetch a single guest by ID
export async function fetchGuestById(id) {
  const response = await fetch(`${API_URL}/guests/${id}`);
  const result = await response.json();
  return result.data; 
} 