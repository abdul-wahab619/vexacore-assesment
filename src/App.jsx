import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext, ThemeProvider } from "./components/Theme";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import { homeSections, aboutSections, contactSections } from "./utils/dumyData";
import "./index.css";

function AppContent() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={theme}>
      <Header />
      <Routes>
        <Route path="/" element={<Home sections={homeSections} />} />
        <Route path="/about" element={<About sections={aboutSections} />} />
        <Route
          path="/contact"
          element={<Contact sections={contactSections} />}
        />
      </Routes>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppContent />
      </Router>
    </ThemeProvider>
  );
}
