import protfolio from "../assets/images/protofoleo.png";
import tennisTick from "../assets/images/ppp.png";
import "../styles/proto.css";

export default function PortfolioSection() {
  return (
    <>
      {/* WHITE HEADER */}
      <section className="portfolio-header">
        <span className="portfolio-icon">📁</span>
        <span className="portfolio-tag">PORTFOLIO</span>
        <h2 className="portfolio-title">
          The Successfully <span>Snabb</span> Businesses
        </h2>

        <div className="portfolio-subtitle">
          We take pride in catering their growing business needs and making
          them stand apart on the App Store & Google Play.
        </div>
      </section>

      {/* BLUE SECTION */}
      <section className="portfolio-blue">
        <div className="portfolio-wrapper">

          {/* LEFT CONTENT */}
          <div className="portfolio-left">
            <h1 className="app-title">
             <span className="tick-wrapper">
    <img src={tennisTick} alt="tennis tick" />
  </span>
</h1>

            <p className="app-desc">
              TennisPAL is a community where you can find and connect with <br/>
              other like-minded tennis players using the app. Use TennisPAL to<br/>
              find your next tennis partner, share your favourite moments, <br/>
              discover a new tennis court, and more.<br/>
              Meet, play, share, and learn tennis, anytime, anywhere!
            </p>

            <div className="available">
              <strong>Available on:</strong>
              <span></span>
              <span>▶</span>
            </div>

            <div className="stats">
              <div>
                <p>Downloads:</p>
                <strong>1k+</strong>
              </div>

              <div className="divider"></div>

              <div>
                <p>Rating:</p>
                <strong>5 / 5</strong>
              </div>
            </div>

            <button className="contact-btn">Contact Us</button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="portfolio-right">
            <img src={protfolio} alt="TennisPal App" />
          </div>

        </div>
      </section>
    </>
  );
}
