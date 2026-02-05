import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Businesses from "./pages/Businesses";
import Customers from "./pages/Customers";
import Vendors from "./pages/Vendors";
import Company from "./pages/Company";
import Contact from "./pages/Contact";
import BookDemo from "./pages/BookDemo";
import VendorPartnership from "./pages/VendorPartnership";
import { Toaster } from "./components/ui/sonner";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/businesses" element={<Businesses />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/vendors" element={<Vendors />} />
          <Route path="/company" element={<Company />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/demo" element={<BookDemo />} />
          <Route path="/about" element={<Company />} />
          <Route path="/vendor-partnership" element={<VendorPartnership />} />
          <Route path="/partner" element={<Vendors />} />
        </Routes>
        <Footer />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;
