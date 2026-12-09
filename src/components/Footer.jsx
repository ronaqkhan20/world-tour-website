
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-main">

        {/* Brand */}
        <div className="footer-brand">
          <h2>WANDERLY<span>.</span></h2>

          <p>
            Discover new places, embrace different cultures
            and create memories that last a lifetime.
          </p>

          <div className="footer-socials">
            <a href="https://instagram.com">IG ↗</a>
            <a href="https://facebook.com">FB ↗</a>
            <a href="https://pinterest.com">PIN ↗</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>EXPLORE</h3>
          <a href="#home">Home</a>
          <a href="#destinations">Destinations</a>
          <a href="#experiences">Experiences</a>
          <a href="#packages">Packages</a>
        </div>

        {/* Company */}
        <div className="footer-links">
          <h3>COMPANY</h3>
          <a href="#about">About Us</a>
          <a href="#contact">Contact Us</a>
          <a href="#contact">Get in Touch</a>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">


<div className="footer-image">
 
<img
  src="https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=900"
  alt="Beautiful natural waterfall and green forest"
/>
</div>

          <h3>STAY INSPIRED</h3>

          <p>
            Get inspired for your next adventure
            and explore the world with us.
          </p>

          <a href="#contact" className="footer-newsletter-btn">
            Plan Your Journey <span>↗</span>
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 WANDERLY. All rights reserved.</p>

        <p>MADE FOR THE LOVE OF TRAVEL ✦</p>

        <a href="#home">BACK TO TOP ↑</a>
      </div>

    </footer>
  );
}

export default Footer;
