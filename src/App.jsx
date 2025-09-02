import React from "react";
import { Routes, Route } from "react-router-dom";
import Homepage from "./pages/homepage/homepage";
import BookDetails from "./pages/bookpage/bookdetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/book/:id" element={<BookDetails />} />
    </Routes>
  );
}
export default App;