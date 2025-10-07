import {BrowserRouter as Router, Routes, Route } from "react-router-dom";
import pagesRouter from "./Navbar";
import NavUl from "./Navb";
export default function Navbar() {
  return (
    <Router>
      <NavUl />
      <Routes>
        <Route path="" element={<pagesRouter.Home />} />
        <Route path="new" element={<pagesRouter.New />} />
        <Route path="women" element={<pagesRouter.Women />} />
        <Route path="men" element={<pagesRouter.Home />} />
        <Route path="kids" element={<pagesRouter.Kids/>} />
        <Route path="brands" element={<pagesRouter.Brands />} />
        <Route path="Gifts" element={<pagesRouter.Gifts/>} />
        <Route path="contact" element={<pagesRouter.Contact />} />
      </Routes>
    </Router>
  );
}
