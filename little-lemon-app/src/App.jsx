import React, { useState } from "react";
import "./index.css";

// The Provider component we built — it holds reservation state and
// hands it out to any descendant that asks for it via useContext.
import { ReservationProvider } from "./context/ReservationContext";

import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Specials from "./components/Specials/Specials";
import Testimonials from "./components/Testimonials/Testimonials";
import About from "./components/About/About";
import Footer from "./components/Footer/Footer";
import Reservations from "./components/Reservations/Reservations";

function App() {

  const [page, setPage] = useState("home");

  return (
    // Everything inside <ReservationProvider> — Header, Reservations,
    <ReservationProvider>
      <div className="App">
        <Header currentPage={page} onNavigate={setPage} />
        {page === "home" && (
          <>
            <Hero />
            <Specials />
            <Testimonials />
            <About />
          </>
        )}

        {/* Only rendered when page is "reservations". */}
        {page === "reservations" && <Reservations />}

        <Footer />
      </div>
    </ReservationProvider>
  );
}

export default App;
