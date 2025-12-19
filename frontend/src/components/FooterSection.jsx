import "../styles/footerSection.css";

import logo from "../assets/images/slogo.jpeg";
import instagram from "../assets/images/instagram.jpeg";
import facebook from "../assets/images/facebook.jpeg";
import linkedin from "../assets/images/linked.jpeg";
import youtube from "../assets/images/youtube.jpeg";
import whatsapp from "../assets/images/ww.png";
import s from "../assets/images/s.svg";
import g from "../assets/images/g.png";

export default function FooterSection() {
  return (
    <>
      <footer className="footer">
        <div className="footer-container">

          {/* LEFT */}
          <div className="footer-brand">
            <img src={logo} alt="SnabbTech Logo" className="footer-logo" />

            <p className="footer-location">
              Location: Mohali, India | Patran, India | Dublin, Ireland |
              Surrey, Canada | Sharjah, UAE
            </p>

            <div className="footer-socials">
              <img src={facebook} alt="facebook" />
              <img src={instagram} alt="instagram" />
              <img src={linkedin} alt="linkedin" />
              <img src={youtube} alt="youtube" />
              <img src={s} alt="youtube" />
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <h4 className="footer-title">Services</h4>
            <ul>
              <li>Web App Development</li>
              <li>Mobile App Development</li>
              <li>Software Development</li>
            </ul>
          </div>

          {/* INDUSTRIES */}
          <div>
            <h4 className="footer-title">Industries</h4>
            <ul>
              <li className="active">Healthcare</li>
              <li>E-Commerce</li>
              <li>Food & Pickup & Delivery</li>
              <li>Home Services / Fitness</li>
              <li>Sports</li>
            </ul>
          </div>

          {/* RESOURCES */}
          <div>
            <h4 className="footer-title">Resources</h4>
            <ul>
              <li>Blog</li>
              <li>Portfolio</li>
              <li>Partnerships</li>
              <li>About Us</li>
              <li>Email Us: ashish@snabbtech.com</li>
              <li>SnabbHealth</li>
            </ul>

            <div className="footer-badges">
              <img src={g} alt="GoodFirms Partner" className="goodfirms-badge" />

              <div className="badge-text">
                TOP ECOMMERCE <br />
                WEB DESIGN <br />
                COMPANY
              </div>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          Copyright © 2025 SnabbTech | All Rights Reserved
        </div>
      </footer>

     <div className="whatsapp-wrapper">
  <span className="whatsapp-text">Contact us</span>

  <a
    href="https://wa.me/919999999999"
    target="_blank"
    rel="noreferrer"
    className="whatsapp-fixed"
  >
    <img src={whatsapp} alt="whatsapp" />
  </a>
</div>
    </>
  );
}