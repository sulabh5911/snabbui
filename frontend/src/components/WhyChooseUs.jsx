import handcraft from "../assets/images/handcraft.png";
import feature from "../assets/images/feature.png";
import hand from "../assets/images/hand.png";
import h from "../assets/images/h.png";
import "../styles/whyChooseUs.css";

export default function WhyChooseUs() {
  return (
    <section className="why-section">

      <div className="why-heading">
        <span className="why-tag">💚 WHY CHOOSE US?</span>

        <h2>
          Why Choose Our Digital <span>Solutions ?</span>
        </h2>

        <p>
          We bring the expertise, experience, and efficiency needed to build
          your tech product—without the risks.
        </p>
      </div>

      <div className="why-cards">

        <div className="why-card">
          <img src={handcraft} alt="" />
          <div className="why-content">
            <h3>Lack of In-House Tech Expertise</h3>
            <p>
              Businesses struggle to build and maintain a custom tech team.
            </p>
            <button>Get in Touch</button>
          </div>
        </div>

        <div className="why-card">
          <img src={h} alt="" />
          <div className="why-content">
            <h3>High Cost & Complexity</h3>
            <p>
              Hiring, training, and managing developers takes time and resources.
            </p>
            <button>Get in Touch</button>
          </div>
        </div>

        <div className="why-card">
          <img src={feature} alt="" />
          <div className="why-content">
            <h3>Trial & Error Risks</h3>
            <p>
              Developing tech solutions without experience leads to costly mistakes.
            </p>
            <button>Get in Touch</button>
          </div>
        </div>

        <div className="why-card">
          <img src={hand} alt="" />
          <div className="why-content">
            <h3>Customize with Flexible Enjoyment</h3>
            <p>
              Craft an application designed to the unique requirements of your business.
            </p>
            <button>Get in Touch</button>
          </div>
        </div>

      </div>
    </section>
  );
}
