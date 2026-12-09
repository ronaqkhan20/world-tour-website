
import "./Cards.css";

function Cards() {
  const destinations = [
    {
      name: "N Seoul Tower",
      country: "Seoul, South Korea",
      image: "https://images.unsplash.com/photo-1538485399081-7191377e8241?w=1000"
    },
    {
      name: "Kashmir",
      country: "Pakistan",
      image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=1000"
    },
    {
      name: "Istanbul",
      country: "Turkey",
      image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1000"
    },
    {
      name: "Kuala Lumpur",
      country: "Malaysia",
      image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=1000"
    },
    {
      name: "Eiffel Tower",
      country: "Paris, France",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1000"
    },
    {
      name: "Burj Khalifa",
      country: "Dubai, UAE",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1000"
    },
    {
      name: "Iceland",
      country: "Northern Europe",
      image: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?w=1000"
    },
    {
      name: "Doha",
      country: "Qatar",
      image: "https://images.unsplash.com/photo-1578895101408-1a36b834405b?w=1000"
    },
    
  ];

  return (
    <section className="destinations" id="destinations">

      <div className="destination-heading">
        <div>
          <p className="section-tag">
            ✦ PLACES TO EXPLORE
          </p>

          <h2>
            Explore the world.
            <span> Find your escape.</span>
          </h2>
        </div>

        <p className="destination-description">
          Discover extraordinary places, beautiful cultures
          and unforgettable experiences around the world.
        </p>
      </div>

      <div className="cards-container">

        {destinations.map((place, index) => (
          <div
            className={`destination-card card-${index + 1}`}
            key={place.name}
          >
            <img src={place.image} alt={place.name} />

            <div className="card-overlay">
              <div className="card-info">
                <p>{place.country}</p>
                <h3>{place.name}</h3>
              </div>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Cards;
