function HeroSection() {
  return (<section className="hero">


    <div className="hero-overlay">

      <div className="hero-left">

        <div className="hero-brand">



        </div>

        <h1>
          PURE MILK.
          <br />
          PURE <span>LOVE.</span>
          <br />
          EVERY DAY.
        </h1>

        <p className="hero-desc">
          Farm fresh milk delivered directly
          from trusted dairy farms to your doorstep.
        </p>

        <div className="features">

          <div className="feature">
            🌿
            <span>100% Natural</span>
          </div>

          <div className="feature">
            🐄
            <span>Trusted Farms</span>
          </div>

          <div className="feature">
            🧪
            <span>No Additives</span>
          </div>

          <div className="feature">
            🚚
            <span>Delivery Before 7 AM</span>
          </div>

        </div>

        <button className="hero-btn">
          Subscribe Now
        </button>

      </div>

    </div>

  </section>

  );
}

export default HeroSection;
