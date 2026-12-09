
import "./Packages.css";

function Packages() {
  const packages = [
    {
      number: "01",
      name: "Alpine Escape",
      location: "SWITZERLAND",
      duration: "06 Days / 05 Nights",
      price: "$890",
      description:
        "Discover breathtaking mountain views, peaceful lakes and beautiful alpine villages.",
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
      label: "MOUNTAIN RETREAT"
    },
    {
      number: "02",
      name: "Tropical Paradise",
      location: "MALDIVES",
      duration: "05 Days / 04 Nights",
      price: "$1,250",
      description:
        "Escape to crystal-clear waters, tropical beaches and unforgettable sunsets.",
      image:
        "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1200",
      label: "ISLAND GETAWAY"
    },
    {
      number: "03",
      name: "Turkish Dreams",
      location: "CAPPADOCIA, TURKEY",
      duration: "07 Days / 06 Nights",
      price: "$760",
      description:
        "Explore magical landscapes, historic streets and beautiful Turkish culture.",
      image:
        "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=1200",
      label: "CULTURAL JOURNEY"
    }
  ];

  return (
    <section className="packages" id="packages">

      <div className="packages-heading">
        <div>
          <p className="section-tag">
            ✦ HANDPICKED JOURNEYS
          </p>

          <h2>
            Your next escape.
            <span> Your story.</span>
          </h2>
        </div>

        <p className="packages-intro">
          Explore our carefully selected travel packages
          and discover places worth remembering.
        </p>
      </div>

      <div className="packages-grid">

        {packages.map((item) => (
          <article className="package-card" key={item.number}>

            <div className="package-image">
              <img src={item.image} alt={item.name} />
              <span className="package-label">
                {item.label}
              </span>
              <span className="package-arrow">↗</span>
            </div>

            <div className="package-content">

              <div className="package-location">
                <span>✦ {item.location}</span>
                <span>{item.number}</span>
              </div>

              <h3>{item.name}</h3>

              <p className="package-description">
                {item.description}
              </p>

              <div className="package-bottom">
                <div>
                  <p className="package-duration">DURATION</p>
                  <p className="package-days">{item.duration}</p>
                </div>

                <div className="package-price">
                  <p>STARTING FROM</p>
                  <h4>{item.price}</h4>
                </div>
              </div>

              <a href="#contact" className="package-btn">
                Discover Package <span>↗</span>
              </a>

            </div>
          </article>
        ))}

      </div>
    </section>
  );
}

export default Packages;
