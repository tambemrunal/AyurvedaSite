// src/App.jsx
import "./i18n";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Gallery from "./pages/Gallery";
import Feedback from "./pages/Feedback";
import Enquiry from "./pages/Enquiry";
import './App.css'
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/enquiry" element={<Enquiry />} />
        {/* Payment placeholder */}
        <Route path="/payment" element={<div className="p-6">Payment coming soon...</div>} />
      </Routes>
    </Router>
  );
}

export default App;
