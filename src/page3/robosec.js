import React, { useEffect } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import groupRobo from "../assets/robo_sec/robo3.png";
import wallet from "../assets/card/wallet.png";
import icontocard from "../assets/card/icontocard.png";
import phonetocard from "../assets/card/phonetocard.png";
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
    <section className=" position-relative" style={{height: "152vh"}}>
      <Container className="position-relative">
        {/* Robot Image */}
           <CircleShadow
           className="hide-circle"
         size={700}
         style={{ top: 100, left: 340 , opacity: 0.3 , position: 'absolute' }}
       />
             
        <Row className="justify-content-center mb-5">
          <Col xs="auto">
            <img
              src={groupRobo}
              alt="Robot"
              className="img-fluid fade-in-up-on-scroll robo-image "
            />
          </Col>
        </Row>

        {/* Cards Section */}
      <Row
  className="  responsive-card card-robo media start-50  w-100 justify-content-center g-4"
  style={{ top: "92%" }}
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
          Loan Prediction
          </Card.Title>
          <Card.Text className="card-text-custom mt-3">
           Predict the likelihood of a customer defaulting on a loan.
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
          src={icontocard}
          className="img-fluid"
          style={{ width: "150px" ,marginTop: "40px"} }
        />
        <Card.Body>
          <Card.Title className="outlined-text" style={{marginTop: "-15px"}}>
            Fraud Detection
          </Card.Title>
          <Card.Text className="card-text-custom">
            Instantly detect suspicious transactions to prevent credit card fraud.
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
  </Col>
    {/* Card 3 */}
  <Col md={5} className="d-flex justify-content-center">
    <div className="outer-border p-3 fade-in-up-on-scroll card-wrapper">
      <Card className="text-center card-color border-1 border-white align-items-center equal-card">
        <Card.Img
          variant="top"
          src={phonetocard}
          className="img-fluid"
          style={{ width: "150px" ,marginTop: "40px"} }
        />
        <Card.Body>
          <Card.Title className="outlined-text" style={{marginTop: "-15px"}}>
           Customer Segmentation
          </Card.Title>
          <Card.Text className="card-text-custom">
           Segment customers based on behavior and financial patterns for personalized services.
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
