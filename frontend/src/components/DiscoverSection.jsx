import "../styles/discoverSection.css";

export default function DiscoverSection() {
  return (
    <section className="discover-section">

      {/* TOP PART */}
      <div className="discover-container">

        {/* LEFT TEXT */}
        <div className="discover-left">
          <h2>
            Discover the <span className="green">Latest</span><br />
            <span className="green">Innovations</span> at SnabbTech
          </h2>
        </div>

        {/* RIGHT GREEN BOX */}
        <div className="discover-right">
          <p>
            Stay ahead with cutting-edge solutions in AI, product engineering,and <br/>
            custom development. From scalable SaaS platforms to GenAI-powered <br/>
            automation, we’re building the future of tech—efficient, secure, and <br/>
            ready to scale.
          </p>
        </div>

      </div>

      <div className="reviews-container">
  <div className="reviews-inner">
    <div className="review-box">
      <h3>Google</h3>
      <div className="rating-line">
        <span className="rating-text">4.8</span>
        <span className="stars">★★★★★</span>
      </div>
    </div>
    <div className="review-box">
      <h3>Facebook</h3>
      <div className="rating-line">
        <span className="rating-text">5.0</span>
        <span className="stars">★★★★★</span>
      </div>
    </div>

    <div class="review-box clutch-box">
  <div class="clutch-top-row">
    <div class="clutch-left">
      <span class="reviewed-on">REVIEWED ON</span>
      <h3 class="clutch">Clutch</h3>
    </div>

    <div class="clutch-right">
      <span class="starss">★★★★★</span>
      <div class="review-count">4 REVIEWS</div>
    </div>
  </div>
</div>
  </div>
</div>


    </section>
  );
}
