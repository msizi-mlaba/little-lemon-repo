// Reservations.jsx
//
// This is the "page" component for reservations. It doesn't do any
// form logic itself (that's BookingForm's job) — instead it:
// 1. Holds ONE piece of state: "has a reservation been confirmed yet?"
// 2. Passes a function DOWN to BookingForm via props, so BookingForm
//    can tell this component when a booking succeeds.
// 3. Conditionally renders ConfirmationBanner based on that state.
//
// This pattern — parent owns the state, children receive functions/data
// via props — is often called "lifting state up".

import React, { useState } from "react";
// These now live in their own folders alongside this one, so we go
// up one level (../) to reach "components", then back down into
// each component's own folder.
import BookingForm from "../BookingForm/BookingForm";
import ConfirmationBanner from "../ConfirmationBanner/ConfirmationBanner";
import "./Reservations.css";

function Reservations() {
  // confirmedReservation starts as `null`, meaning "nothing booked yet".
  // Once a booking succeeds, we'll store the reservation object here,
  // which causes this component to re-render and show the banner.
  const [confirmedReservation, setConfirmedReservation] = useState(null);

  // This function is defined HERE (in the parent) but will be CALLED
  // by BookingForm (the child), once its Formik onSubmit succeeds.
  // We pass it down as the `onBooked` prop below.
  function handleBooked(reservation) {
    setConfirmedReservation(reservation);
  }

  return (
    <section className="reservations-page">
      <div className="reservations-inner">
        <h1>Reserve a Table</h1>
        <p>Fill out the form below and we'll get your table ready.</p>

        {/* We hand `handleBooked` down to BookingForm as the `onBooked` prop.
            BookingForm doesn't know or care what this function does — it
            just calls onBooked(newReservation) once the form is valid and
            submitted. This is how data flows back UP from child to parent:
            not by returning a value, but by calling a function the parent
            gave it. */}
        <BookingForm onBooked={handleBooked} />

        {/* Conditional rendering with &&: if confirmedReservation is
            `null` (falsy), React renders nothing here. Once it becomes
            an object (truthy), React renders ConfirmationBanner and
            passes that reservation object down as a prop. */}
        {confirmedReservation && (
          <ConfirmationBanner reservation={confirmedReservation} />
        )}
      </div>
    </section>
  );
}

export default Reservations;
