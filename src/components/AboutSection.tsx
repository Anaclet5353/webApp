// src/components/AboutSection.tsx
import "./../styles/AboutSection.css";
import chair from "../assets/Chair.jpeg";
import lamp from "../assets/image 9.avif";
import Button from "./Button";


export default function AboutSection() {
  return (
    <section className="about">
      <div className="about-item">
        <div className="about-text">
          <h3>Get Outstanding Furniture.</h3>
          <p>
           Outstanding Furniture is more than just a
            brand—it is a statement of elegance, durability,
             and comfort. With a commitment to quality 
             craftsmanship, we design and create pieces
              that transform every space into a reflection of style and
               sophistication. 
              
          </p>
          <Button label="Learn More" />
        </div>
        <img src={chair} alt="Modern Chair" />
      </div>

      <div className="about-item ">
        <img src={lamp} alt="Lamp" />
        <div className="about-text">
          <h3>Perfect Modern Lighting.</h3>
          <p>
            Create the perfect ambience with carefully designed lamps and
            lighting accessories.
            Create the perfect ambience with carefully designed lamps and
            lighting accessories.Create the perfect ambience with carefully designed lamps and
            lighting accessories.
          </p>
          <Button label="Explore Now" />
        </div>
      </div>
    </section>
  );
}