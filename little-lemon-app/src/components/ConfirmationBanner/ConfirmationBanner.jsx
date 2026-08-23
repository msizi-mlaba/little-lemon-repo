// ConfirmationBanner.jsx
//
// A simple "dumb" component: it doesn't manage any of its own state
// logic, it just receives data via props and displays it. This is a
// common and healthy pattern — not every component needs to know
// about Context or hold state; some just render what they're given.

import React, { useEffect, useRef } from "react";
import "./ConfirmationBanner.css";

// PROPS: `reservation` is an object like
// { id, date, time, guests, occasion, name, email }
// passed down from the parent (Reservations.jsx). This component has
// no idea HOW that data was created (Formik, Context, etc.) — it just
// displays whatever it's handed. This separation of concerns makes
// components easier to reuse and reason about.
function ConfirmationBanner({ reservation }) {
  // Another useRef example: this time we use it to get a handle on the
  // banner's own DOM node, so we can scroll it into view programmatically.
  const bannerRef = useRef(null);

  // This effect's dependency array is [reservation]. That means it runs
  // every time a NEW reservation object is passed in (i.e. every time a
  // fresh booking is confirmed) — not on every re-render in general.
  useEffect(() => {
    if (bannerRef.current) {
      // scrollIntoView is a native browser DOM method — nothing
      // React-specific about it. We can call it because bannerRef.current
      // points at the real <div> element rendered below.
      bannerRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [reservation]);

  return (
    // ref={bannerRef} is what lets React fill in bannerRef.current
    // with this exact <div> once it's been added to the page.
    <div className="confirmation-banner" ref={bannerRef}>
      <h2>Reservation Confirmed 🎉</h2>
      <p>Thanks, {reservation.name}! Here are your booking details:</p>
      <ul>
        <li>
          <strong>Date:</strong> {reservation.date}
        </li>
        <li>
          <strong>Time:</strong> {reservation.time}
        </li>
        <li>
          <strong>Guests:</strong> {reservation.guests}
        </li>
        <li>
          <strong>Occasion:</strong> {reservation.occasion}
        </li>
        <li>
          <strong>Email:</strong> {reservation.email}
        </li>
      </ul>
    </div>
  );
}

export default ConfirmationBanner;
