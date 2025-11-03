import { Container, Row, Col } from "react-bootstrap";
import heroimg from "../assets/hero_sec/hero3.png";

// page 3
function Hero() {
  return (
    <div className="hero-section">
      <Container>
        <Row className="align-items-center justify-content-center hero-row">
          <Col md={6} className="hero-text-col fade-in-up">
            <h1 className="hero-title">
              <span className="hero-gradient-text">Finance</span>  AI Projects
            </h1>
            <p className="hero-subtitle">
               Intelligent solutions for secure and profitable financial decisions.
            </p>
          </Col>
          <Col md={6} className="hero-img-col fade-in-up" style={{ animationDelay: "0.5s" }}>
            <img
              src={heroimg}
              alt="Money Illustration"
              className="hero-image move "
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Hero;