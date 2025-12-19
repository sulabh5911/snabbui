import "../styles/industrySection.css";
import industryImg from "../assets/images/industry.webp";

export default function IndustrySection() {
  return (
    <section className="industry-section">
      <div className="industry-container">

        {/* LEFT IMAGE */}
        <div className="industry-image">
          <img src={industryImg} alt="Industry" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="industry-content">
          <span className="industry-tag">OUR INDUSTRY</span>

          <h2 className="industry-title">
            Here are 3 Reasons to <br />
            Patronize <span>SnabbTech</span>
          </h2>

          <div className="industry-text">
            <h4>Expert In-House Team</h4>
            <p>
              100+ products delivered by our experienced tech,
              project management, and QA experts.
            </p>

            <h4>Cost-Efficient Solution</h4>
            <p>
              40–50% lower cost vs building an in-house team.
            </p>

            <h4>Faster Execution, Zero Compliance Hassle</h4>
            <p>
              Scale up/down quickly without HR and compliance overheads.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
