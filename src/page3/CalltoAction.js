import React, { useEffect } from "react";
import hand from "../assets/card/moneytocard.png";
import { Container, Row, Col, Button } from "react-bootstrap";
// page 2 
function CalltoAction() {
  useEffect(() => {
    const items = document.querySelectorAll(".fade-in-up-on-scroll");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    items.forEach((item) => observer.observe(item));

    return () => {
      items.forEach((item) => observer.unobserve(item));
    };
  }, []);

  return (
    <section className="hero-two d-flex align-items-center ">
      <Container>
        <Row className="align-items-center">
          {/* Left column */}
          <Col md={6} className="text-white fade-in-up-on-scroll">
            <h1 style={{textAlign: "left", color:"white"}} className="outlined-text-call">
     
             Decisions powered by
              <br />
               intelligence, <span className="call-highlight">driven </span>by trust.
            </h1>
            <div className="d-flex justify-content-center">
              <Button variant="outline-light" className="btn-pill fw-semibold">
                <span>Send Us a Message</span>
              </Button>
            </div>
          </Col>

          {/* Right column */}
          <Col
            md={6}
            className="d-flex justify-content-center align-items-center position-relative fade-in-up-on-scroll media-card"
          >
            <div className="image-frame rotate">
              <img
                src={hand}
                alt="Handshake illustration"
                className="img-fluid framed-image w-100 rotate"
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default CalltoAction;
  