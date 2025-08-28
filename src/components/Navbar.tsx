// src/components/Navbar.tsx
import "./../styles/Navbar.css";
import logo from "../assets/app-logo.jpg";
import { Search } from "lucide-react"; // search icon

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <img src={logo} alt="App Logo" className="logo-img" />

        {/* Nav Links */}
        <nav className="nav-links">
          <a href="#">Products</a>
          <a href="#">Interior</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>

        {/* Search Bar */}
        <div className="search-bar">
          <input type="text" placeholder="Search..." />
          <button>
            <Search size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
