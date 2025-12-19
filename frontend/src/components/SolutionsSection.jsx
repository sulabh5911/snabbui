import "../styles/solutionsSection.css";

export default function SolutionsSection() {
  return (
    <section className="solutions-section">
      <div className="solutions-container">

        {/* HEADER */}
        <div className="solutions-header">
          <h2>
            Unique Solutions <span>SnabbTech offers</span>
          </h2>
          <p>Beyond Development: End-to-End Product Success</p>
        </div>

        {/* CARDS */}
        <div className="solutions-cards">

          <div className="solution-card">
            <div className="icon">📊</div>
            <h3>In-Depth Consulting</h3>
            <p>
              Accurate scoping to crystallize the right
              product roadmap.
            </p>
          </div>

          <div className="solution-card">
            <div className="icon">🎯</div>
            <h3>Bug-Free Guarantee</h3>
            <p>
              Free 90-day support to ensure seamless
              deployment.
            </p>
          </div>

          <div className="solution-card">
            <div className="icon">🛡️</div>
            <h3>Industry-Standard Quality Audits</h3>
            <p>
              Every product meets performance, security,
              and scalability benchmarks.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
