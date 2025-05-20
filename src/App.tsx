import { HashRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import { BookingPage } from "./pages/BookingPage";
import { ConfirmationPage } from "./pages/ConfirmationPage";
import { AboutPage } from "./pages/AboutPage";

import "./App.css";
import "dynamic-form-library/styles/library.css";
import "dynamic-form-library/styles/minimalistic.css";
import "dynamic-form-library/styles/classic.css";

function App() {
    return (
        <Router>
            <div className="App">
                <nav className="navbar">
                    <div className="logo">Adventure Tours</div>
                    <div className="nav-links">
                        <NavLink
                            to="/"
                            end
                            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
                        >Booking</NavLink>
                        <NavLink
                            to="/confirmation"
                            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
                        >My history</NavLink>
                        <NavLink
                            to="/about"
                            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
                        >AboutUs</NavLink>
                    </div>
                </nav>

                <Routes>
                    <Route path="/" element={<BookingPage />} />
                    <Route path="/confirmation" element={<ConfirmationPage />} />
                    <Route path="/about" element={<AboutPage />} />
                </Routes>
            </div>
            <footer
                style={{
                    marginTop: "4rem",
                    padding: "2rem 1rem",
                    textAlign: "center",
                    backgroundColor: "#2e2e2e",
                    color: "#8c8c8c",
                    borderTop: "1px solid #ddd",
                }}
            >
                <p style={{ margin: 0 }}>
                    &copy; {new Date().getFullYear()} Demo Page for Bachelor Work | Explore more. Worry less.
                </p>
            </footer>
        </Router>
    );
}

export default App;
