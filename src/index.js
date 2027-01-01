import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Navigate, Routes } from "react-router-dom";

// styles
import "bootstrap/scss/bootstrap.scss";
import "assets/scss/paper-kit.scss?v=1.3.0";
import "assets/demo/demo.css?v=1.3.0";
// pages
import Home from "views/Home.js";
// The CV page (views/CV.js) is kept in the source but is not on the site.
// To bring it back: uncomment the import below, add
// <Route path="/cv" element={<CV />} /> to the routes, and turn its menu
// link on in components/Navbars/IndexNavbar.js.
// import CV from "views/CV.js";
import Justme from "views/Justme.js";
import Projects from "views/Projects.js";
import Readings from "views/Readings.js";
import Publications from "views/Publications.js";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/publications" element={<Publications />} />
      {/* old address of the Writings page */}
      <Route path="/writings" element={<Navigate to="/publications" replace />} />
      <Route path="/readings" element={<Readings />} />
      <Route path="/justme" element={<Justme />} />
      {/* any other address goes to Home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </BrowserRouter>
);
