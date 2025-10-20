import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import CertificateCard from "./CertificateCards";
import Particle from "../Particle";
import cert1 from "../../Assets/cert1.png"; // Replace with actual certificate images
import cert2 from "../../Assets/cert2.png";
import cert3 from "../../Assets/cert3.png";

function Certificates() {
  return (
    <Container fluid className="certificate-section">
      <Particle />
      <Container>
        <h1 className="certificate-heading">
          My <strong className="purple">Certificates </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are some of the certificates I've earned.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="certificate-card">
            <CertificateCard
              imgPath={cert1}
              title="Certificate 1"
              description="Description of Certificate 1."
              link="https://example.com/cert1"
            />
          </Col>

          <Col md={4} className="certificate-card">
            <CertificateCard
              imgPath={cert2}
              title="Certificate 2"
              description="Description of Certificate 2."
              link="https://example.com/cert2"
            />
          </Col>

          <Col md={4} className="certificate-card">
            <CertificateCard
              imgPath={cert3}
              title="Certificate 3"
              description="Description of Certificate 3."
              link="https://example.com/cert3"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Certificates;
