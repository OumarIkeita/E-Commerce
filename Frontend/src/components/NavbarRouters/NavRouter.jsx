import {BrowserRouter as Router, Routes, Route } from "react-router-dom";
import pagesRouter from "./Navbar";
import NavUl from "./Navb";
export default function Navbar() {
  return (
    <Router>
      <NavUl />
      <Routes>
        <Route path="" element={<pagesRouter.Home />} />
        <Route path="market" element={<pagesRouter.Makert />} />
        <Route path="contact" element={<pagesRouter.Contact />} />
      </Routes>
    </Router>
  );
}
