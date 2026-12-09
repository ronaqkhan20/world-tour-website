
import "./About.css";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200"
          alt="Beautiful mountain landscape"
        />

        <div className="about-image-caption">
          <span>EXPLORE BEYOND LIMITS</span>
          <span>✦ WANDERLY</span>
        </div>
      </div>

      <div className="about-content">

        <p className="about-tag">
          ✦ THE STORY BEHIND WANDERLY
        </p>

        <h2>
          We believe
          <span> every journey </span>
          has a story.
        </h2>

        <p className="about-description">
          At WANDERLY, we believe travelling is more
          than visiting new places. It's about discovering
          different cultures, creating beautiful memories
          and experiencing the world in your own way.
        </p>

        <p className="about-description">
          From peaceful mountain escapes to exciting
          city adventures, we're here to make every
          journey worth remembering.
        </p>

        <div className="about-highlights">

          <div>
            <h3>01</h3>
            <p>Unique Destinations</p>
          </div>

          <div>
            <h3>02</h3>
            <p>Curated Experiences</p>
          </div>

          <div>
            <h3>03</h3>
            <p>Unforgettable Memories</p>
          </div>

        </div>

        <a href="#destinations" className="about-btn">
          Discover Our World <span>↗</span>
        </a>

      </div>

    </section>
  );
}

export default About;
