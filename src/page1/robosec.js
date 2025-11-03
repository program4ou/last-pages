import React, { useEffect } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import groupRobo from "../assets/robo_sec/robotsec.png";
import wallet from "../assets/card/wallet.png";
import CircleShadow from "../components/circle_shadwo.js";

function Robosec() {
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
      { threshold: 0.2 } // يبدأ الأنيميشن لما 20% من العنصر يظهر
    );

    items.forEach((item) => observer.observe(item));

    return () => {
      items.forEach((item) => observer.unobserve(item));
    };
  }, []);

  return (
    <section className="py-5 position-relative">
      <Container>
        <CircleShadow
        className="hide-circle"
          size={700}
          style={{ top: 120, left: 450, opacity: 0.3, position: "absolute" }}
        />

        {/* Robot Image */}
        <Row className="justify-content-center mb-5">
          <Col xs="auto">
            <img
              src={groupRobo}
              alt="Robot"
              className="img-fluid fade-in-up-on-scroll robo-image"
            />
          </Col>
        </Row>

        {/* Cards Section */}
        <Row
          className="  responsive-card card-robo start-50  w-100 justify-content-center g-4"
          style={{ top: "75%" }}
        >
          {/* Card 1 */}
          <Col md={5} className="d-flex justify-content-center">
            <div className="outer-border p-3 fade-in-up-on-scroll card-wrapper">
              <Card className="text-center card-color border-1 border-white align-items-center equal-card">
                <Card.Img
                  variant="top"
                  src={wallet}
                  className="img-fluid"
                  style={{ width: "150px", marginTop: "40px" }}
                />
                <Card.Body>
                  <Card.Title className="outlined-text ">
                    Sales Forecasting
                  </Card.Title>
                  <Card.Text className="card-text-custom mt-3">
                    Predict future sales using historical and seasonal trends
                  </Card.Text>
                </Card.Body>
              </Card>
            </div>
          </Col>

          {/* Card 2 */}
          <Col md={5} className="d-flex justify-content-center">
            <div className="outer-border p-3 fade-in-up-on-scroll card-wrapper">
              <Card className="text-center card-color border-1 border-white align-items-center equal-card">
                <Card.Img
                  variant="top"
                  src={wallet}
                  className="img-fluid"
                  style={{ width: "150px", marginTop: "40px" }}
                />
                <Card.Body>
                  <Card.Title
                    className="outlined-text"
                    style={{ marginTop: "-15px" }}
                  >
                    Customer Lifetime Value Prediction
                  </Card.Title>
                  <Card.Text className="card-text-custom">
                    Estimate the long-term value a customer will bring to the
                    business
                  </Card.Text>
                </Card.Body>
              </Card>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Robosec;
