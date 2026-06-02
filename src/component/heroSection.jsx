import "./heroSection.css";

export const Herosection = () => {
  return (
    <section className="hero-section">

      <img src="/heroSection3.jpg" alt="banner" className="hero-img" />

      <div className="overlay"></div>

      <div className="hero-content">
        <h1>Upgrade Your Style</h1>
        <p>Discover the latest trends in fashion & lifestyle</p>

        <div className="hero-buttons">
          <button className="btn-primary">Shop Now</button>
          <button className="btn-secondary">Explore</button>
        </div>
      </div>

    </section>
  );
};