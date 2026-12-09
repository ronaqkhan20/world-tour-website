
import "./Experiences.css";

function Experiences() {
  const experiences = [
    {
      number: "01",
      title: "Adventure & Nature",
      description:
        "Discover wild landscapes, breathtaking mountains and unforgettable outdoor adventures.",
      image:
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200",
      category: "FOR THE EXPLORERS"
    },
    {
      number: "02",
      title: "Luxury Escapes",
      description:
        "Experience peaceful stays, beautiful resorts and extraordinary moments in style.",
      image:
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200",
      category: "FOR THE DREAMERS"
    },
    {
      number: "03",
      title: "Cultural Journeys",
      description:
        "Explore historic streets, local traditions and the stories behind every destination.",
      image:
        "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1200",
      category: "FOR THE CURIOUS"
    }
  ];

  return (
    <section className="experiences" id="experiences">

      <div className="experience-heading">
        <div>
          <p className="section-tag">
            ✦ TRAVEL YOUR WAY
          </p>

          <h2>
            More than places.
            <span> It's an experience.</span>
          </h2>
        </div>

        <p className="experience-intro">
          Every journey has a story. Find the kind
          of experience that makes yours unforgettable.
        </p>
      </div>

      <div className="experience-grid">

        {experiences.map((item) => (
          <div className="experience-card" key={item.number}>

            <img src={item.image} alt={item.title} />

            <div className="experience-overlay">

              <div className="experience-top">
                <span>{item.number}</span>
                <span>↗</span>
              </div>

              <div className="experience-info">
                <p>{item.category}</p>
                <h3>{item.title}</h3>
                <p className="experience-description">
                  {item.description}
                </p>
              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Experiences;
