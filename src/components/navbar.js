import React, { useState } from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { X } from "lucide-react";


export default function NavbarComponent() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Navbar expand="lg" className="bg-transparent py-3">
      <Container className="d-flex justify-content-between align-items-center">
        {/* Logo */}
        <Navbar.Brand href="#" className="fs-4 fw-bold text-white">
          Neuronix
        </Navbar.Brand>

        {/* Toggle for mobile */}
        <Navbar.Toggle
          aria-controls="main-nav"
          className="navmenu"
          onClick={() => setMenuOpen(true)}
        />

        {/* Links Capsule - Desktop */}
        <Navbar.Collapse id="main-nav" className="justify-content-center d-none d-lg-flex">
          <Nav
            className="d-flex align-items-center justify-content-between"
            style={{
              width: "640px",
              height: "56px",
              borderRadius: "70px",
              border: "1px solid rgba(89,29,169,0.8)",
              padding: "0 61px",
              gap: "89px",
              background: "transparent",
            }}
          >
            {["Service", "Contact Us", "About Us"].map((text, idx) => (
              <Nav.Link
                key={idx}
                href={"#" + text.toLowerCase().replace(" ", "")}
                className="fs-4 fw-light text-white"
                style={{ transition: "all 0.3s ease" }}
                onMouseEnter={(e) => {
                  e.target.style.setProperty("color", "#fff", "important");
                  e.target.style.transform = "scale(1.1)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.setProperty("color", "#dbd9d9ff", "important");
                  e.target.style.transform = "scale(1)";
                }}
              >
                {text}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>

        {/* Login button - Desktop only */}
        <div className="d-none d-lg-flex">
          <Button
            style={{
              width: "104px",
              height: "47px",
              borderRadius: "30px",
              border: "1px solid #000",
              background:
                "linear-gradient(180deg, #000000 0%, #591DA9 28.85%, #051960 100%)",
              boxShadow: "0px 4px 4px rgba(0,0,0,1)",
              transition: "opacity 0.3s ease",
            }}
            className="text-white fw-bold"
          >
            Log in
          </Button>
        </div>
      </Container>

      {/* Fullscreen Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {/* Close Button */}
        <button className="close-btn" onClick={() => setMenuOpen(false)}>
          <X size={32} />
        </button>

        {/* Links */}
        <Nav className="flex-column gap-4 text-center">
          {["Service", "Contact Us", "About Us"].map((text, idx) => (
            <Nav.Link
              key={idx}
              href={"#" + text.toLowerCase().replace(" ", "")}
              className="fs-2 fw-light text-white"
              onClick={() => setMenuOpen(false)}
            >
              {text}
            </Nav.Link>
          ))}
        </Nav>

        {/* Login button in menu */}
        <div className="mt-5">
          <Button
            style={{
              width: "140px",
              height: "50px",
              borderRadius: "30px",
              border: "1px solid #000",
              background:
                "linear-gradient(180deg, #000000 0%, #591DA9 28.85%, #051960 100%)",
              boxShadow: "0px 4px 4px rgba(0,0,0,1)",
            }}
            className="text-white fw-bold"
            onClick={() => setMenuOpen(false)}
          >
            Log in
          </Button>
        </div>
      </div>
    </Navbar>
  );
}
