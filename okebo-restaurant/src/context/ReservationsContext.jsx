// ReservationsContext.jsx - handles reservations through the backend
import { createContext, useContext } from "react";
import API_URL from "../services/api";

const ReservationsContext = createContext();

export function ReservationsProvider({ children }) {
  // Submit a reservation request to the backend
  const addReservation = async (details) => {
    const response = await fetch(`${API_URL}/reservations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        customer_name: details.name,
        email: details.email,
        phone: details.phone,
        reservation_date: details.date,
        reservation_time: details.time,
        number_of_guests: details.guests,
        occasion: details.eventType,
        special_request: details.notes,
      }),
    });

    const data = await response.json();

    // Display an error if the backend rejects the reservation
    if (!response.ok) {
      throw new Error(data.message || "Could not submit reservation.");
    }

    // Return the actual reservation reference from MySQL
    return {
      ...details,
      id: data.reservationId,
      status: "pending",
    };
  };

  const value = { addReservation };

  return (
    <ReservationsContext.Provider value={value}>
      {children}
    </ReservationsContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useReservations() {
  return useContext(ReservationsContext);
}
