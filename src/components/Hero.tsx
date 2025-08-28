// src/components/Hero.tsx
import "./../styles/Hero.css";
import Button from "./Button";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h2>A Modern Office <br /> Look for Your Space</h2>
          <p>
            Discover stunning collections of modern furniture and decor to
            elevate your home or workspace.
            Discover stunning collections of modern furniture and decor to
            elevate your home or workspace.
            Discover stunning collections of modern furniture and decor to
            elevate your home or workspace.
            Discover stunning collections of modern furniture and decor to
            elevate your home or workspace.
          </p>
          <Button label="Discover Now" />
        </div>
      </div>
    </section>
  );
}
