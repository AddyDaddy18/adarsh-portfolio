import "./About.css";
import heroImage from "../assets/hero.png";

function About() {
  return (
    <section className="about">

      <div className="about-container">

        <div className="about-image">
          <img src={heroImage} alt="Adarsh" />
        </div>

        <div className="about-content">

          <span className="section-tag">
            ABOUT ME
          </span>

          <h2>
            Graphic Designer &
            Creative Problem Solver
          </h2>

          <p>
            I'm Adarsh Singh, a passionate graphic designer
            focused on creating modern visual identities,
            impactful branding systems, social media creatives,
            packaging designs and digital experiences that help
            brands stand out.
          </p>

          <p>
            My goal is to combine creativity and strategy to
            build memorable designs that connect with people
            and drive results.
          </p>

          <div className="about-stats">

            <div>
              <h3>50+</h3>
              <span>Projects</span>
            </div>

            <div>
              <h3>3+</h3>
              <span>Years</span>
            </div>

            <div>
              <h3>20+</h3>
              <span>Clients</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;