import "../styles/servicesSection.css";

export default function ServicesSection() {
  return (
    <section className="services">
      <div className="services-container">

        <div className="service-card">
          <div className="service-icon">🖥️</div>
          <h3>Custom Software Development</h3>
          <p>
            Web & mobile applications <br/>
            tailored to business needs.
          </p>
        </div>

        <div className="service-card">
          <div className="service-icon">⚙️</div>
          <h3>Generative AI<br/>
             Development</h3>
          <p>
            AI-powered solutions for <br/>
            automation and innovation.
          </p>
        </div>

        <div className="service-card">
          <div className="service-icon">🌐</div>
          <h3>Product Engineering <br/>
            & Consultation</h3>
          <p>
            Expert guidance on how to 
            <br/>build, what to build,
            and how <br/>
            to scale.
          </p>
        </div>

        <div className="service-card">
          <div className="service-icon">📈</div>
          <h3>Growth and<br/>
            Description
          </h3>
          <p>
            We help startups and SMEs <br/>
            turn ideas into
            scalable digital <br/>
            AI—cost-effectively.
          </p>
        </div>

      </div>
    </section>
  );
}
