// src/components/CallToAction.tsx

import "./../styles/CallToAction.css";
import Button from "./Button";

export default function CallToAction() {
  return (
    <section className="cta">
      <h2>Stylish. Functional. Modern.</h2>
      <p>
        Furnish your living and working spaces with timeless designs and
        long-lasting comfort.
         Furnish your living and working spaces with timeless designs and
        long-lasting comfort.
      </p>
      <Button label="Browse Collection" />
    </section>
  );
}
