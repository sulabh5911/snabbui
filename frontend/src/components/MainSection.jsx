import "../styles/mainSection.css";
import firstpageimage from "../assets/images/firstpageimage.webp";
import Taxi from "../assets/images/TAXI.png";

export default function MainSection() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${firstpageimage})` }}
    >
      <div className="hero-container">

        {/* LEFT CONTENT */}
        <div className="hero-text">
          <h1>
            Your Trusted Tech <br />
            Partner in <span className="green">Product</span><br />
            <span className="green">Engineering.</span>
          </h1>

          <p>
            Bespoke Web, App, and Custom GenAI <br />
            Development—from Concept to Scalable, Secure, <br />
            and High-Performance Solutions.
          </p>

          <button className="hero-btn">Get in Touch</button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-image">
          <img src={Taxi} alt="Preview" />
        </div>

      </div>
    </section>
  );
}
