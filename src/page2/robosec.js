import React, { useEffect } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import groupRobo from "../assets/robo_sec/robo2.png";
import wallet from "../assets/card/wallet.png";
import CircleShadow from "../components/circle_shadwo.js";
// page 2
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
            <CircleShadow
            className="hide-circle"
          size={700}
          style={{ top: 10, left: 450 , opacity: 0.3 , position: 'absolute' }}
        />
              
      <Container>
        {/* Robot Image */}
        <Row className="justify-content-center mb-5">
          <Col xs="auto">
            <img
              src={groupRobo}
              alt="Robot"
              className="img-fluid fade-in-up-on-scroll robo-image mb-5"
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
          style={{ width: "150px", marginTop: "40px"}}
        />
        <Card.Body>
          <Card.Title className="outlined-text " >
           Supply Chain Optimization
          </Card.Title>
          <Card.Text className="card-text-custom mt-3">
           Optimize logistics and inventory to reduce delays and costs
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
          style={{ width: "150px" ,marginTop: "40px"} }
        />
        <Card.Body>
          <Card.Title className="outlined-text" style={{marginTop: "-15px"}}>
            Predictive Maintenance
          </Card.Title>
          <Card.Text className="card-text-custom">
            Predict equipment failures before they happen to avoid downtime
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
