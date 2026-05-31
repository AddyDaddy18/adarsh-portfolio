import "./Hero.css";
import heroImage from "../assets/hero.png";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-gradient"></div>

      

      <div className="hero-content">

        <div className="hero-left">

          <p className="script">
            Graphic Designer
          </p>

          <h1 className="hero-title">
            CREATIVE
          </h1>

          <h1 className="hero-title red ">
            DESIGNER
          </h1>

          <p className="description">
            Building memorable brands, stunning visual
            identities, modern websites and engaging
            digital experiences.
          </p>

          <div className="buttons">

            <button className="primary-btn">
              View Projects
            </button>

            <button className="secondary-btn">
              Contact Me
            </button>

          </div>

          <div className="stats">

            <div>
              <h2>50+</h2>
              <p>Projects Completed</p>
            </div>

            <div>
              <h2>3+</h2>
              <p>Years Experience</p>
            </div>

          </div>

        </div>

        <div className="hero-right">

          <div className="image-glow"></div>

          <img
            src={heroImage}
            alt=""
            className="hero-image"
          />

          <div className="floating card1">
            Logo Design & Branding
          </div>

          <div className="floating card2">
            UI/UX Design & Web Design
          </div>

          <div className="floating card3">
            Packaging Design
          </div>

          <div className="floating card4">
            Social Media Design
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
