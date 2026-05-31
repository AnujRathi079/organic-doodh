import Navbar from "../components/Navbar";
import Hero from "../components/HeroSection";
import Footer from "../components/Footer";

function Home() {
return (
<> <Navbar />


  <Hero />

  {/* STATS */}

  <section className="stats-section">

    <div className="stats-grid">

      <div>
        <h1>500+</h1>
        <p>Happy Customers</p>
      </div>

      <div>
        <h1>50+</h1>
        <p>Dairy Farms</p>
      </div>

      <div>
        <h1>1000+</h1>
        <p>Daily Deliveries</p>
      </div>

      <div>
        <h1>100%</h1>
        <p>Organic Products</p>
      </div>

    </div>

  </section>

  {/* PRODUCTS */}

  <section className="products">

    <h2>Our Premium Products</h2>

    <div className="product-grid">

      <div className="product-card">
        <h3>🥛 Organic Milk</h3>
        <p>
          Fresh farm milk delivered daily.
        </p>
      </div>

      <div className="product-card">
        <h3>🧈 Desi Butter</h3>
        <p>
          Pure homemade butter from organic milk.
        </p>
      </div>

      <div className="product-card">
        <h3>🧀 Fresh Paneer</h3>
        <p>
          Soft and healthy paneer made daily.
        </p>
      </div>

      <div className="product-card">
        <h3>🥣 Natural Curd</h3>
        <p>
          Traditional curd prepared naturally.
        </p>
      </div>

    </div>

  </section>

  {/* WHY CHOOSE US */}

  <section className="features">

    <h2>Why Choose Organic Doodh?</h2>

    <div className="feature-grid">

      <div className="feature-card">
        <h1>🥛</h1>
        <h3>100% Organic</h3>
        <p>
          Fresh milk directly from farms.
        </p>
      </div>

      <div className="feature-card">
        <h1>🚚</h1>
        <h3>Fast Delivery</h3>
        <p>
          Delivered every morning.
        </p>
      </div>

      <div className="feature-card">
        <h1>🌱</h1>
        <h3>Natural Products</h3>
        <p>
          No preservatives or chemicals.
        </p>
      </div>

      <div className="feature-card">
        <h1>❤️</h1>
        <h3>Trusted Quality</h3>
        <p>
          Loved by thousands of customers.
        </p>
      </div>

    </div>

  </section>

  {/* TESTIMONIALS */}

  <section className="testimonials">

    <h2>What Our Customers Say</h2>

    <div className="testimonial-grid">

      <div className="testimonial-card">
        ⭐⭐⭐⭐⭐
        <p>
          Best dairy products I've ever used.
          Fresh and healthy.
        </p>
        <h4>- Rahul Sharma</h4>
      </div>

      <div className="testimonial-card">
        ⭐⭐⭐⭐⭐
        <p>
          Daily milk delivery is always on time.
        </p>
        <h4>- Priya Verma</h4>
      </div>

      <div className="testimonial-card">
        ⭐⭐⭐⭐⭐
        <p>
          Pure organic products with amazing quality.
        </p>
        <h4>- Ankit Singh</h4>
      </div>

    </div>

  </section>

  <Footer />
</>


);
}

export default Home;
