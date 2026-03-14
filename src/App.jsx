import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Detail from "./pages/Detail";

export default function App() {
  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif" }}>
      <link
        href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&display=swap"
        rel="stylesheet"
      />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/cocktails" element={<Products />} />
        <Route path="/cocktails/:id" element={<Detail />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}
