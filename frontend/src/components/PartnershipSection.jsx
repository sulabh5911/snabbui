import "../styles/partnership.css";
import partnershipImg from "../assets/images/partnership.jpeg";

export default function PartnershipSection() {
  return (
    <section className="partnership">
      <div className="partnership-container">

        {/* LEFT CONTENT */}
        <div className="partnership-left">
          <span className="partnership-tag">
            PARTNERSHIPS
          </span>

          <h1 className="partnership-title">
            <span className="line-1">Driving Innovation Through </span>
            <span className="line-2">Strategic Collaborations</span>
          </h1>

          <p className="partnership-desc">
            At SnabbTech, we believe in the power of partnerships to <br/>
            accelerate growth and deliver cutting-edge solutions.
          </p>

          <button className="partnership-btn">
            Get in Touch
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="partnership-right">
          <img src={partnershipImg} alt="Partnership Meeting" />
        </div>

      </div>
    </section>
  );
}
