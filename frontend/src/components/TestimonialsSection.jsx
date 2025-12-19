import "../styles/testimonialsSection.css";

export default function TestimonialsSection() {
  return (
    <section className="testimonials">
      <div className="testimonials-container">

        <div className="testimonials-left">
          <h2>
            What our <span>clients</span><br />
            say about us.
          </h2>

          <p>
            Aliquam tristique libero at dui sodales, et placerat orci
            lobortis. Donec metus lorem, vulputate at sapien.
          </p>
        </div>
        <div className="bg-lines"></div>
<div className="dot one"></div>
<div className="dot two"></div>
<div className="dot three"></div>

        <div className="testimonials-right">

          <div className="testimonial-card">
            <div className="stars">★★★★★</div>

            <p className="review-text">
              SnabbTech consistently delivers efficient and reliable service,
              demonstrating a clear understanding of project requirements.
            </p>

            <div className="review-footer">
              <div>
                <h4>Nathan</h4>
                <span>Founder</span>
              </div>
              <div className="quote">”</div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="stars">★★★★★</div>

            <p className="review-text">
              He skillfully transformed our idea into reality, demonstrating
              expertise and precision.
            </p>

            <div className="review-footer">
              <div>
                <h4>Omkar</h4>
                <span>CEO</span>
              </div>
              <div className="quote">”</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}