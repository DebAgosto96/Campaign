import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import VideoBG from "./components/VideoBG";
import Footer from "./components/Footer";
import HomePage from "./views/HomePage";
import "./App.css";

const PlaceholderPage = ({ title, text }) => {
  return (
    <section
      style={{
        maxWidth: "1000px",
        margin: "6rem auto",
        padding: "3rem 2rem",
        textAlign: "center",
        color: "white",
        background: "rgba(8,20,38,0.78)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        borderRadius: "1rem",
        border: "1px solid rgba(255,255,255,0.12)",
        boxShadow: "0 10px 28px rgba(0,0,0,0.35)",
      }}
    >
      <h1>{title}</h1>
      <p style={{ marginTop: "1rem", lineHeight: "1.7" }}>{text}</p>
    </section>
  );
};

const App = () => {
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/about"
            element={
              <PlaceholderPage
                title="About Christopher J. Pirce"
                text="Learn more about Christopher J. Pirce, his background, and his commitment to serving the community."
              />
            }
          />
          <Route
            path="/platform"
            element={
              <PlaceholderPage
                title="Public Safety Plan"
                text="Explore the campaign’s priorities for public safety, accountability, and community trust."
              />
            }
          />
          <Route
            path="/support"
            element={
              <PlaceholderPage
                title="Community Support"
                text="Read why residents and supporters believe Christopher J. Pirce is the right choice for sheriff."
              />
            }
          />
          <Route
            path="/events"
            element={
              <PlaceholderPage
                title="Campaign Events"
                text="Stay updated on campaign appearances, local events, and opportunities to connect with the campaign."
              />
            }
          />
          <Route
            path="/volunteer"
            element={
              <PlaceholderPage
                title="Volunteer"
                text="Help support the campaign by volunteering your time and getting involved in the community."
              />
            }
          />
          <Route
            path="/donate"
            element={
              <PlaceholderPage
                title="Donate"
                text="Support the campaign and help build a safer, stronger future for the county."
              />
            }
          />
          <Route
            path="/contact"
            element={
              <PlaceholderPage
                title="Contact the Campaign"
                text="Reach out to the campaign for questions, support, or volunteer information."
              />
            }
          />
          <Route
            path="/faq"
            element={
              <PlaceholderPage
                title="Frequently Asked Questions"
                text="Find answers to common questions about the campaign and its priorities."
              />
            }
          />
        </Routes>
      </main>

      <Footer />
    </>
  );
};

export default App;