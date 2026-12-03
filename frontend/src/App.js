// frontend/src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./pages/Footer";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Achievements from "./pages/Achievements";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
import AdminBookings from "./pages/AdminBookings";

// ✅ New Articles components
import ArticlesList from "./components/ArticlesList";
import ArticleCreate from "./components/ArticleCreate";
import ArticleView from "./components/ArticleView";

function App() {
  return (
    <Router>
      <div
        className="app-wrapper"
        style={{
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh"
        }}
      >
        {/* Navbar */}
        <Navbar />

        {/* Main Page Content */}
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/book" element={<Booking />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin/bookings" element={<AdminBookings />} />

            {/* ✅ Articles Routes */}
            <Route path="/articles" element={<ArticlesList />} />
            <Route path="/articles/new" element={<ArticleCreate />} />
            <Route path="/articles/:id" element={<ArticleView />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;