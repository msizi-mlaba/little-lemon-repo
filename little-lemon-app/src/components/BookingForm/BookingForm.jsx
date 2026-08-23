// BookingForm.jsx
//
// This component renders the actual reservation form. It brings together:
// - Formik (form state, validation, submit handling)
// - useContext (read/write shared reservation data)
// - useRef (grab a direct reference to a DOM input)
// - useEffect (side effects: auto-focus on mount, sync times when date changes)
// - props (receiving a callback function from its parent)

import React, { useContext, useEffect, useRef } from "react";
import { useFormik } from "formik"; // Formik's hook-based API
// NOTE: this path now goes up TWO levels (../../) instead of one (../),
// because this file moved from components/BookingForm.jsx into
// components/BookingForm/BookingForm.jsx — one folder deeper than before.
import { ReservationContext } from "../../context/ReservationContext";
import "./BookingForm.css";

// PROPS: this component receives a single prop called `onBooked`.
// `onBooked` is a FUNCTION that was created in the PARENT component
// (Reservations.jsx) and passed down to us. We don't know or care what
// it does internally — we just call it when a booking succeeds. This is
// the standard way a child component "talks back up" to its parent:
// the parent hands down a function, the child calls it with data.
function BookingForm({ onBooked }) {
  // useContext(ReservationContext) reaches up to the nearest
  // <ReservationContext.Provider> (set up in App.jsx) and pulls out
  // the `value` object it's providing. We destructure out just the
  // pieces this component needs.
  const { availableTimes, updateTimesForDate, addReservation } =
    useContext(ReservationContext);

  // useRef(null) creates a mutable object: { current: null }.
  // Unlike useState, updating a ref does NOT cause a re-render.
  // We'll attach this ref to the date <input> below (ref={dateInputRef})
  // so React fills in `dateInputRef.current` with the real DOM node,
  // letting us call native DOM methods on it (like .focus()).
  const dateInputRef = useRef(null);

  // useFormik is the hook version of Formik. It manages all the form's
  // moving parts for us: current field values, validation errors, which
  // fields the user has already interacted with (touched), and the
  // submit process — so we don't need a separate useState for every field.
  const formik = useFormik({
    // initialValues: the starting value for every field when the form
    // first renders (and also what it resets back to after a successful submit).
    initialValues: {
      date: "",
      time: "",
      guests: 1,
      occasion: "Birthday",
      name: "",
      email: "",
    },

    // validate: Formik automatically calls this function whenever values
    // change or the form is submitted. We inspect `values` and return an
    // `errors` object — any key we set here becomes an error message
    // Formik will expose as formik.errors.<fieldName>.
    validate: (values) => {
      const errors = {};

      if (!values.date) {
        errors.date = "Please choose a date.";
      }
      if (!values.time) {
        errors.time = "Please choose a time.";
      }
      if (!values.name.trim()) {
        errors.name = "Please enter your name.";
      }
      if (!values.email) {
        errors.email = "Please enter your email.";
      } else if (!/\S+@\S+\.\S+/.test(values.email)) {
        // Quick regex check for "something@something.something".
        errors.email = "That doesn't look like a valid email address.";
      }
      if (values.guests < 1 || values.guests > 10) {
        errors.guests = "Number of guests must be between 1 and 10.";
      }

      return errors; // Formik reads this to decide if the form is valid
    },

    // onSubmit only runs once validation passes (errors object is empty)
    // AND the user has clicked submit. Formik gives us `values` (the final
    // field values) and a second argument with helper functions, of which
    // we use `resetForm`.
    onSubmit: (values, { resetForm }) => {
      // Build a plain object representing this reservation.
      // Date.now() returns a big number (milliseconds since 1970) which
      // is a quick and easy way to generate a "good enough" unique id.
      const newReservation = { id: Date.now(), ...values };

      // Call the Context function to store this reservation in shared
      // state, so any other component reading `reservations` from
      // ReservationContext will see it too.
      addReservation(newReservation);

      // Call the function passed down from our PARENT (Reservations.jsx)
      // via props, handing it the new reservation. This is how the
      // parent finds out "hey, a booking just succeeded!".
      onBooked(newReservation);

      // Reset every field back to initialValues, ready for another booking.
      resetForm();
    },
  });

  // ---- EFFECT #1: focus the date field once, on mount ----
  // useEffect(fn, []) with an EMPTY dependency array means "run this
  // function exactly once, right after the component's first render,
  // and never again (unless the component unmounts and remounts)."
  useEffect(() => {
    // dateInputRef.current will be the actual <input> DOM element,
    // because we attached ref={dateInputRef} to it in the JSX below.
    if (dateInputRef.current) {
      dateInputRef.current.focus(); // moves the user's cursor there automatically
    }
  }, []); // <- empty array = only on first mount

  // ---- EFFECT #2: refresh available times whenever the date changes ----
  // This effect's dependency array is [formik.values.date, updateTimesForDate].
  // That means React will re-run this function ONLY when either of those
  // two values is different from the last render — not on every render.
  useEffect(() => {
    if (formik.values.date) {
      // Ask the Context (our "shared brain") to recalculate which times
      // are available for the newly chosen date.
      updateTimesForDate(formik.values.date);
    }
  }, [formik.values.date, updateTimesForDate]);
  // (updateTimesForDate is wrapped in useCallback back in the Context file,
  // specifically so its reference stays stable here and doesn't cause
  // this effect to re-run on every single render.)

  return (
    <form className="booking-form" onSubmit={formik.handleSubmit}>
      {/* ---- Date field ---- */}
      <div className="form-row">
        <label htmlFor="date">Choose date</label>
        <input
          id="date"
          name="date"
          type="date"
          ref={dateInputRef} // <- lets useEffect #1 call .focus() on this exact element
          value={formik.values.date} // controlled input: value always comes from Formik state
          onChange={formik.handleChange} // Formik updates its internal state on every keystroke
          onBlur={formik.handleBlur} // marks the field as "touched" once the user clicks away
        />
        {/* Only show the error if the field has been touched AND has an error,
            so we don't yell at the user before they've even typed anything. */}
        {formik.touched.date && formik.errors.date && (
          <span className="field-error">{formik.errors.date}</span>
        )}
      </div>

      {/* ---- Time field ---- */}
      <div className="form-row">
        <label htmlFor="time">Choose time</label>
        <select
          id="time"
          name="time"
          value={formik.values.time}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        >
          <option value="">Select a time</option>
          {/* availableTimes comes from Context, and updates whenever
              updateTimesForDate() runs (see Effect #2 above). We map
              over it to generate one <option> per time slot. */}
          {availableTimes.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
        {formik.touched.time && formik.errors.time && (
          <span className="field-error">{formik.errors.time}</span>
        )}
      </div>

      {/* ---- Guests field ---- */}
      <div className="form-row">
        <label htmlFor="guests">Number of guests</label>
        <input
          id="guests"
          name="guests"
          type="number"
          min="1"
          max="10"
          value={formik.values.guests}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.guests && formik.errors.guests && (
          <span className="field-error">{formik.errors.guests}</span>
        )}
      </div>

      {/* ---- Occasion field ---- */}
      <div className="form-row">
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          name="occasion"
          value={formik.values.occasion}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        >
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
          <option value="Business">Business</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {/* ---- Name field ---- */}
      <div className="form-row">
        <label htmlFor="name">Full name</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="e.g. Msizi Mlaba"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.name && formik.errors.name && (
          <span className="field-error">{formik.errors.name}</span>
        )}
      </div>

      {/* ---- Email field ---- */}
      <div className="form-row">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="e.g. you@example.com"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.email && formik.errors.email && (
          <span className="field-error">{formik.errors.email}</span>
        )}
      </div>

      {/* type="submit" triggers formik.handleSubmit, set on the <form> above */}
      <button type="submit" className="btn btn-primary">
        Reserve Table
      </button>
    </form>
  );
}

export default BookingForm;
