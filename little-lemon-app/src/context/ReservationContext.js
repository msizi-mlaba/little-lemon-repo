// ReservationContext.js
//
// WHAT IS THIS FILE FOR?
// Context lets us share data (state + functions) between components
// WITHOUT passing props down manually through every level in between.
// That manual passing-down-through-every-level is called "prop drilling",
// and Context is React's built-in way to avoid it for data that lots
// of different components need (like "what reservation data do we have?").

// We need three things from React:
// - createContext: builds the "box" that holds our shared data
// - useState: lets our Provider component hold and update state
// - useCallback: lets us keep function references stable between renders
//   (explained in detail further down, it matters for useEffect later)
import React, { createContext, useState, useCallback } from "react";

// createContext() creates a Context object. Any component wrapped inside
// <ReservationContext.Provider> can "tap into" this box using the
// useContext() hook, no matter how deeply nested that component is.
// We export it so other files (BookingForm.jsx, Header.jsx, etc.) can
// import it and read from it.
export const ReservationContext = createContext();

// A small helper function that returns the starting list of time slots.
// This runs once, just to give useState an initial value below.
function getDefaultTimes() {
  // An array of strings representing 24-hour time slots.
  return ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
}

// ReservationProvider is a component whose ONLY job is to hold state
// and hand it out via Context. We will wrap our whole <App /> in this
// component (see App.jsx), so every component inside App can access
// reservation data.
//
// { children } is a prop that EVERY component automatically receives
// if you nest other JSX inside it, e.g.:
//   <ReservationProvider> <App /> </ReservationProvider>
// Here, "children" would be the <App /> element.
export function ReservationProvider({ children }) {
  // ---- STATE #1: availableTimes ----
  // This is the list of time slots the customer can currently choose
  // from. useState returns:
  //   [0] the CURRENT value (availableTimes)
  //   [1] a FUNCTION to update that value and trigger a re-render (setAvailableTimes)
  const [availableTimes, setAvailableTimes] = useState(getDefaultTimes());

  // ---- STATE #2: reservations ----
  // This is the list of every reservation that has been submitted so far
  // in this browser session. It starts empty because nobody has booked yet.
  const [reservations, setReservations] = useState([]);

  // ---- FUNCTION #1: updateTimesForDate ----
  // In a real restaurant app, this would call an API like
  // `fetch("/api/available-times?date=" + date)`. Here we FAKE that by
  // deterministically shuffling a list of times based on the date chosen,
  // just so picking a different date visibly changes the dropdown options.
  //
  // Why useCallback?
  // Every time ReservationProvider re-renders (e.g. because availableTimes
  // changed), a plain function declared inside it would normally be
  // recreated as a BRAND NEW function in memory. If BookingForm's
  // useEffect depends on this function (see BookingForm.jsx), React would
  // think "this dependency changed!" on every render and re-run the
  // effect forever — an infinite loop. useCallback(fn, []) tells React
  // "keep reusing the SAME function reference, only rebuild it if the
  // dependency array changes" — and our array is empty, so it's built once
  // and reused forever. This keeps things predictable for anything that
  // depends on it.
  const updateTimesForDate = useCallback((date) => {
    // new Date(date).getDate() gives us the day-of-month number (1-31).
    // "|| 1" is a fallback in case date is empty/invalid, so we don't crash.
    const dayOfMonth = new Date(date).getDate() || 1;

    // A bigger pool of possible time slots to rotate through.
    const allPossibleTimes = [
      "17:00", "17:30", "18:00", "18:30", "19:00",
      "19:30", "20:00", "20:30", "21:00", "21:30",
    ];

    // Use the day number to decide how far to "rotate" the array.
    // This is just a simple trick to make different dates show different times.
    const rotateBy = dayOfMonth % allPossibleTimes.length;

    // Spread syntax (...) copies array items into a new array.
    // We take everything from 'rotateBy' onward, then everything before it,
    // stitched together — this simulates "different availability per day".
    const rotated = [
      ...allPossibleTimes.slice(rotateBy),
      ...allPossibleTimes.slice(0, rotateBy),
    ];

    // Only keep the first 6 so the dropdown doesn't get too long,
    // then update state — this triggers a re-render of anything reading
    // availableTimes from Context.
    setAvailableTimes(rotated.slice(0, 6));
  }, []); // empty dependency array = this function is created only ONCE

  // ---- FUNCTION #2: addReservation ----
  // Called when a booking is successfully submitted. Adds the new
  // reservation onto our list of reservations.
  const addReservation = useCallback((newReservation) => {
    // IMPORTANT: we never mutate state directly (e.g. reservations.push(...)).
    // Instead, setReservations receives a FUNCTION that gets the previous
    // value and returns a brand-new array (previous items + the new one).
    // React requires a new array reference so it can detect the change.
    setReservations((previousReservations) => [
      ...previousReservations,
      newReservation,
    ]);
  }, []);

  // ---- THE VALUE WE SHARE ----
  // This object bundles together everything we want components to be able
  // to read or call via useContext(ReservationContext). Think of this as
  // "what's inside the box".
  const value = {
    availableTimes,      // current list of bookable time slots
    reservations,         // list of all reservations made so far
    updateTimesForDate,   // function: ask for times on a specific date
    addReservation,        // function: save a new reservation
  };

  // <ReservationContext.Provider value={value}> makes `value` available
  // to every component nested inside it. `{children}` renders whatever
  // JSX was passed between the opening/closing ReservationProvider tags
  // in App.jsx (i.e. our entire app).
  return (
    <ReservationContext.Provider value={value}>
      {children}
    </ReservationContext.Provider>
  );
}
