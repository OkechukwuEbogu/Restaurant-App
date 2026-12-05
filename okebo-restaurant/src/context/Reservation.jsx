// ReservationsContext.jsx - keeps every reservation request, shared with any component
import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const ReservationsContext = createContext();

export function ReservationsProvider({ children }) {
  // Used exactly like useState, but saved under "okebo-reservations"
  const [reservations, setReservations] = useLocalStorage(
    "okebo-reservations",
    [],
  );

  // Saves a new reservation request and returns it (the form shows its details)
  const addReservation = (details) => {
    const newReservation = {
      ...details,
      id: "RES-" + Date.now().toString().slice(-6),
      createdAt: new Date().toISOString(),
      status: "pending", // the admin will approve or cancel it later
    };
    setReservations([...reservations, newReservation]);
    return newReservation;
  };

  const value = { reservations, addReservation };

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
