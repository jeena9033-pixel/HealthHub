
import { useState } from "react";
import "./Home.css";

function Home({ onLogin, onRegister }) {
  const [search, setSearch] = useState("");

  const specialities = [
    {
      name: "Cardiology",
      image: "/images/cardiology.png",
      description: "Heart and cardiovascular care",
    },
    {
      name: "Dentistry",
      image: "/images/dentist.png",
      description: "Dental and oral healthcare",
    },
    {
      name: "Dermatology",
      image: "/images/dermatology.png",
      description: "Skin, hair and nail care",
    },
    {
      name: "Gynecology",
      image: "/images/gynecology.png",
      description: "Women's healthcare",
    },
    {
      name: "Neurology",
      image: "/images/neurology.png",
      description: "Brain and nervous system care",
    },
    {
      name: "Ophthalmology",
      image: "/images/opthamology.png",
      description: "Eye and vision care",
    },
    {
      name: "Orthopedics",
      image: "/images/opthopodics.png",
      description: "Bone, joint and muscle care",
    },
    {
      name: "Pediatrics",
      image: "/images/pediatrics.png",
      description: "Healthcare for children",
    },
  ];

  const filteredSpecialities = specialities.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="home-page">

      {/* NAVBAR */}
      <nav className="home-navbar">
        <a href="#home" className="home-logo">
          <span>✚</span> Health Hub
        </a>

        <div className="home-nav-links">
          <a href="#home">Home</a>
          <a href="#hospitals">Hospitals</a>
          <a href="#doctors">Doctors</a>
          <a href="#specialities">Specialities</a>
          <a href="#features">Features</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="home-nav-buttons">
          <button onClick={onLogin} className="home-login-btn">
            Login
          </button>

          <button onClick={onRegister} className="home-register-btn">
            Register
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="home-hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">
            WELCOME TO HEALTH HUB
          </span>

          <h1>
            Better Care Starts with the
            <span> Right Doctor.</span>
          </h1>

          <p>
            Find trusted hospitals and experienced doctors.
            Explore medical specialities and book your
            healthcare appointments easily with Health Hub.
          </p>

          <div className="hero-buttons">
            <button
              className="hero-primary-btn"
              onClick={onRegister}
            >
              Book an Appointment →
            </button>

            <button
              className="hero-secondary-btn"
              onClick={onLogin}
            >
              Login
            </button>
          </div>

          {/* SEARCH */}
          <div className="home-search">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search medical specialities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  scrollToSection("specialities");
                }
              }}
            />

            <button onClick={() => scrollToSection("specialities")}>
              Search
            </button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="/images/healthcare.jpg"
            alt="Healthcare professionals"
          />
        </div>
      </section>

      {/* STATISTICS */}
      <section className="home-stats">
        <div className="stat-item">
          <span>✚</span>
          <div>
            <h3>Multiple Hospitals</h3>
            <p>Explore healthcare facilities</p>
          </div>
        </div>

        <div className="stat-item">
          <span>🩺</span>
          <div>
            <h3>Experienced Doctors</h3>
            <p>Find doctors by speciality</p>
          </div>
        </div>

        <div className="stat-item">
          <span>📅</span>
          <div>
            <h3>Easy Appointments</h3>
            <p>Convenient online booking</p>
          </div>
        </div>
      </section>

      {/* HOSPITALS */}
      <section
        className="features-section"
        id="hospitals"
      >
        <div className="features-image">
          <img
            src="/images/hospital2.jpg"
            alt="Modern hospital building"
          />
        </div>

        <div className="features-content">
          <span>HEALTHCARE FACILITIES</span>

          <h2>Find Trusted Hospitals</h2>

          <p>
            Explore healthcare facilities and discover hospitals
            that provide quality medical services. Health Hub
            connects patients with hospitals and healthcare
            professionals through one convenient platform.
          </p>

          <div className="feature-list">
            <div>
              <span>✓</span>
              <p>
                <strong>Multiple Hospitals</strong>
                <small>
                  Explore different healthcare facilities.
                </small>
              </p>
            </div>

            <div>
              <span>✓</span>
              <p>
                <strong>Hospital Information</strong>
                <small>
                  Find useful hospital details and services.
                </small>
              </p>
            </div>

            <div>
              <span>✓</span>
              <p>
                <strong>Easy Access</strong>
                <small>
                  Discover healthcare services conveniently.
                </small>
              </p>
            </div>
          </div>

          <button
            className="hero-primary-btn"
            onClick={onRegister}
          >
            Explore Hospitals →
          </button>
        </div>
      </section>

      {/* DOCTORS AND SPECIALITIES */}
      <section
        className="specialities-section"
        id="doctors"
      >
        <div className="section-heading">
          <span>OUR DOCTORS</span>

          <h2>Find Doctors by Speciality</h2>

          <p>
            Discover experienced medical professionals
            according to your healthcare needs.
          </p>
        </div>

        <div className="specialities-grid" id="specialities">
          {filteredSpecialities.map((item) => (
            <div
              className="speciality-card"
              key={item.name}
              onClick={onRegister}
            >
              <div className="speciality-image">
                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.style.visibility = "hidden";
                  }}
                />
              </div>

              <div className="speciality-info">
                <h3>{item.name}</h3>

                <p>{item.description}</p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRegister();
                  }}
                >
                  Find Doctors →
                </button>
              </div>
            </div>
          ))}

          {filteredSpecialities.length === 0 && (
            <p className="no-results">
              No matching speciality found.
            </p>
          )}
        </div>
      </section>

      {/* FEATURES */}
      <section
        className="features-section"
        id="features"
      >
        <div className="features-image">
          <img
            src="/images/hospital2.jpg"
            alt="Healthcare services"
          />
        </div>

        <div className="features-content">
          <span>WHY CHOOSE HEALTH HUB?</span>

          <h2>Healthcare Made Simple</h2>

          <p>
            Health Hub brings patients, doctors and hospitals
            together through one convenient healthcare platform.
            Manage your healthcare journey without unnecessary
            complications.
          </p>

          <div className="feature-list">
            <div>
              <span>✓</span>
              <p>
                <strong>Hospital Search</strong>
                <small>
                  Explore hospitals and healthcare services.
                </small>
              </p>
            </div>

            <div>
              <span>✓</span>
              <p>
                <strong>Doctor Discovery</strong>
                <small>
                  Find doctors according to specialities.
                </small>
              </p>
            </div>

            <div>
              <span>✓</span>
              <p>
                <strong>Appointment Management</strong>
                <small>
                  Book and manage appointments online.
                </small>
              </p>
            </div>

            <div>
              <span>✓</span>
              <p>
                <strong>Medical Records</strong>
                <small>
                  Access your healthcare information conveniently.
                </small>
              </p>
            </div>
          </div>

          <button
            className="hero-primary-btn"
            onClick={onRegister}
          >
            Get Started →
          </button>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="section-heading">
          <span>ABOUT US</span>

          <h2>Your Health, Our Priority</h2>

          <p>
            Health Hub is a smart healthcare management platform
            designed to connect patients, doctors and hospitals.
            It helps users discover hospitals, find medical
            specialists, book appointments and manage medical
            information through one platform.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="home-footer" id="contact">
        <div className="footer-main">
          <div className="footer-brand">
            <h2>
              <span>✚</span> Health Hub
            </h2>

            <p>
              Better Care Starts with the Right Doctor.
              Making healthcare services easier and more accessible.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#hospitals">Hospitals</a>
            <a href="#doctors">Doctors</a>
            <a href="#specialities">Specialities</a>
            <a href="#about">About Us</a>
          </div>

          <div className="footer-links">
            <h3>Account</h3>
            <button onClick={onLogin}>Login</button>
            <button onClick={onRegister}>Register</button>
          </div>

          <div className="footer-links">
            <h3>Contact Us</h3>
            <p>Hospital Name: [Your Hospital Name]</p>
            <p>Address: [Hospital Address]</p>
            <p>Email: [Hospital Email]</p>
            <p>Phone: [Contact Number]</p>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 Health Hub. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default Home;
