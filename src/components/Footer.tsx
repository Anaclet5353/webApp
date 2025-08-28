// src/components/Footer.tsx
import "./../styles/Footer.css";
import logo from "../assets/app-logo.jpg";   // ✅ Import logo

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          
          <img src={logo} alt="App Logo" className="footer-logo-img" />
          <p>
            Bringing elegance and comfort to your spaces with curated furniture
            collections.
          </p>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li>About</li>
            <li>Careers</li>
            <li>Blog</li>
          </ul>
        </div>
        <div>
          <h4>Support</h4>
          <ul>
            <li>FAQ</li>
            <li>Contact</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div>
          <h4>Follow Us</h4>
          <ul>
            <li>Facebook</li>
            <li>Instagram</li>
            <li>Twitter</li>
          </ul>
        </div>
      </div>
      <p className="footer-copy">© 2025 Home. D. All rights reserved.</p>
    </footer>
  );
}
