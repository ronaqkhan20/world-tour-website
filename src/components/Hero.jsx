
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-bg"></div>
      <div className="hero-overlay"></div>

      <div className="hero-content">

        <p className="hero-tag">
          ✦ YOUR JOURNEY BEGINS HERE
        </p>

        <h1>
          Discover the
          <br />
          <span>Beauty of the World.</span>
        </h1>

        <p className="hero-description">
          Explore breathtaking destinations, experience
          new cultures and create unforgettable memories
          around the world.
        </p>

        <a href="#destinations" className="hero-btn">
          Explore Destinations <span>↗</span>
        </a>

      </div>

      <div className="hero-bottom">
        <span>01 / EXPLORE THE WORLD</span>
        <span className="scroll-text">SCROLL TO DISCOVER ↓</span>
      </div>

    </section>
  );
}

export default Hero;
