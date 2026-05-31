import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
return ( <div className="contact-page">


  <div className="contact-overlay">

    <div className="contact-container">

      <div className="contact-info">

        <h1>Contact Organic Doodh</h1>

        <p>
          Fresh Dairy Products Delivered
          Directly From Farm To Your Doorstep.
        </p>

        <div className="info-box">
          <FaMapMarkerAlt />
          <span>
            Organic Doodh Pvt Ltd,
            Pune, Maharashtra, India
          </span>
        </div>

        <div className="info-box">
          <FaPhone />
          <span>+91 9876543210</span>
        </div>

        <div className="info-box">
          <FaEnvelope />
          <span>support@organicdoodh.com</span>
        </div>

        <div className="hours">
          <h3>Working Hours</h3>
          <p>Mon - Sat : 8 AM - 8 PM</p>
          <p>Sunday : 9 AM - 5 PM</p>
        </div>

      </div>

      <div className="contact-form">

        <h2>Send Message</h2>

        <input
          type="text"
          placeholder="Your Name"
        />

        <input
          type="email"
          placeholder="Your Email"
        />

        <input
          type="text"
          placeholder="Subject"
        />

        <textarea
          rows="5"
          placeholder="Write your message..."
        ></textarea>

        <button>
          Send Message
        </button>

      </div>

    </div>

    <div className="map-section">

      <iframe
        title="Google Map"
        src="https://maps.google.com/maps?q=Pune&t=&z=13&ie=UTF8&iwloc=&output=embed"
        width="100%"
        height="400"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
      ></iframe>

    </div>

  </div>

</div>


);
}

export default Contact;
