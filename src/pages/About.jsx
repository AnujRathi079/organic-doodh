function About() {
  return (
    <div className="about-page">

      {/* HERO SECTION */}

      <section className="about-hero">

        <div className="about-overlay">

          <span className="hero-tag">
            🌿 Pure Organic Dairy
          </span>

          <h1>From Farm To Family</h1>

          <p>
            Delivering Fresh, Healthy & Organic
            Dairy Products Every Day.
          </p>

          <button className="hero-btn">
            Explore Products
          </button>

        </div>

      </section>

      {/* STORY */}

      <section className="story-section">

        <div className="story-image">

          <img
            src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1200"
            alt="Farm"
          />

        </div>

        <div className="story-content">

          <h2>Our Story</h2>

          <p>
            Organic Doodh was founded with a mission
            to deliver fresh and healthy dairy products
            directly from trusted local farms.
          </p>

          <p>
            We work closely with ethical farmers
            to ensure every product is natural,
            fresh and chemical free.
          </p>

        </div>

      </section>

      {/* WHY CHOOSE US */}

      <section className="why-section">

        <h2>Why Choose Organic Doodh?</h2>

        <div className="why-grid">

          <div className="why-card">
            🌿
            <h3>100% Organic</h3>
            <p>
              Pure products without harmful chemicals.
            </p>
          </div>

          <div className="why-card">
            🚚
            <h3>Daily Delivery</h3>
            <p>
              Fresh dairy delivered every morning.
            </p>
          </div>

          <div className="why-card">
            🐄
            <h3>Healthy Cows</h3>
            <p>
              Ethical farming and proper animal care.
            </p>
          </div>

          <div className="why-card">
            ❤️
            <h3>Quality Assured</h3>
            <p>
              Lab tested and verified for freshness.
            </p>
          </div>

        </div>

      </section>

      {/* PARTNERS */}

      <section className="partners-section">

        <h2>Trusted By Industry Leaders</h2>

        <p>
          Partnering with leading dairy and food brands.
        </p>

        <div className="logo-slider">

          <div className="logo-track">

            <img
              src="https://logo.clearbit.com/amul.com"
              alt="Amul"
            />

            <img
              src="https://logo.clearbit.com/nestle.com"
              alt="Nestle"
            />

            <img
              src="https://logo.clearbit.com/britannia.co.in"
              alt="Britannia"
            />

            <img
              src="https://logo.clearbit.com/danone.com"
              alt="Danone"
            />

            <img
              src="https://logo.clearbit.com/amul.com"
              alt="Amul"
            />

            <img
              src="https://logo.clearbit.com/nestle.com"
              alt="Nestle"
            />

            <img
              src="https://logo.clearbit.com/britannia.co.in"
              alt="Britannia"
            />

          </div>

        </div>

      </section>

      {/* STATS */}

      <section className="stats-section">

        <div className="stat-box">
          <h2>500+</h2>
          <p>Happy Families</p>
        </div>

        <div className="stat-box">
          <h2>50+</h2>
          <p>Farm Partners</p>
        </div>

        <div className="stat-box">
          <h2>1000+</h2>
          <p>Daily Deliveries</p>
        </div>

        <div className="stat-box">
          <h2>100%</h2>
          <p>Organic Products</p>
        </div>

      </section>

      {/* TEAM */}

      <section className="team-section">

        <h2>Meet Our Team</h2>

        <div className="team-grid">

          <div className="team-card">

            <img
              src="https://randomuser.me/api/portraits/men/1.jpg"
              alt="Founder"
            />

            <h3>Anuj Rathi</h3>

            <span>Founder & CEO</span>

          </div>

          <div className="team-card">

            <img
              src="https://randomuser.me/api/portraits/men/2.jpg"
              alt="Operations"
            />

            <h3>Rahul Verma</h3>

            <span>Operations Head</span>

          </div>

          <div className="team-card">

            <img
              src="https://randomuser.me/api/portraits/women/3.jpg"
              alt="Quality"
            />

            <h3>Priya Sharma</h3>

            <span>Quality Control</span>

          </div>

          <div className="team-card">

            <img
              src="https://randomuser.me/api/portraits/men/4.jpg"
              alt="Delivery"
            />

            <h3>Amit Kumar</h3>

            <span>Logistics Manager</span>

          </div>

        </div>

      </section>

      {/* GALLERY */}

      <section className="gallery-section">

        <h2>Life At Organic Doodh</h2>

        <div className="gallery-grid">

          <img
            src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1200"
            alt="Farm"
          />

          <img
            src="https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=1200"
            alt="Cow"
          />

          <img
            src="https://images.unsplash.com/photo-1550583724-b2692b85b150?w=1200"
            alt="Milk"
          />

          <img
            src="https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1200"
            alt="Farm Life"
          />

          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200"
            alt="Organic Food"
          />

          <img
            src="https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=1200"
            alt="Fresh Product"
          />

        </div>

      </section>

      {/* CTA */}

      <section className="about-cta">

        <h2>
          Ready To Experience Pure Organic Dairy?
        </h2>

        <p>
          Join hundreds of happy families today.
        </p>

        <button>
          Subscribe Now
        </button>

      </section>

    </div>
  );
}

export default About;