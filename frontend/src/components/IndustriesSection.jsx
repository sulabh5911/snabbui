import "../styles/industries.css";

import homeservices from "../assets/images/homeservices.jpeg";
import football from "../assets/images/football.jpeg";
import home from "../assets/images/home.jpeg";
import sports from "../assets/images/sports.jpeg";
import healthcare from "../assets/images/healthcare.jpeg";
import transport from "../assets/images/transport.jpeg";
import laptop from "../assets/images/laptop.jpeg";
import book from "../assets/images/book.jpeg";

export default function IndustriesSection() {
  return (
    <section className="industries">
      <div className="industries-header">
        <h2>
          Best <span>Solutions</span>
        </h2>
        <p>
          Continuous iteration and adaptation based on feedback for optimal
          problem-solving.
        </p>
      </div>

      <div className="industries-grid">
        <div className="industry-card">
          <img src={transport} alt="Food & Pickup & Delivery" />
          <h4>Food & Pickup & Delivery</h4>
        </div>

        <div className="industry-card">
          <img src={book} alt="Education" />
          <h4>Education</h4>
        </div>

        <div className="industry-card">
          <img src={homeservices} alt="Home Services" />
          <h4>Home Services</h4>
        </div>

        <div className="industry-card">
          <img src={healthcare} alt="Healthcare" />
          <h4>Healthcare</h4>
        </div>

        <div className="industry-card">
          <img src={home} alt="Real Estate" />
          <h4>Real Estate</h4>
        </div>

        <div className="industry-card">
          <img src={sports} alt="Fitness" />
          <h4>Fitness</h4>
        </div>

        <div className="industry-card">
          <img src={football} alt="Sports" />
          <h4>Sports</h4>
        </div>

        <div className="industry-card">
          <img src={laptop} alt="E-Commerce" />
          <h4>E-Commerce</h4>
        </div>
      </div>
    </section>
  );
}