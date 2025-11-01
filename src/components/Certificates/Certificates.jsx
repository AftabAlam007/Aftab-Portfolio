import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import CertificateCard from "./CertificateCards";
import Particle from "../Particle";
<<<<<<< HEAD
import My_Image1 from "../../Assets/My_Image1.png"; // Replace with actual certificate images
import cert2 from "../../Assets/cert2.png";
=======
import cert1 from "../../Assets/cert1.png"; // Replace with actual certificate images
import cert2 from "../../Assets/cert2.png";
import cert3 from "../../Assets/cert3.png";
>>>>>>> 8228355a24bae015151ae7daf98cbce4d2de3eb6

function Certificates() {
  return (
    <Container fluid className="certificate-section">
      <Particle />
      <Container>
        <h1 className="certificate-heading">
          My <strong className="purple">Certificates </strong>
        </h1>
        <p style={{ color: "white", marginTop: "20px" }}>
          Here are some of the certificates I've earned.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="certificate-card">
            <CertificateCard
<<<<<<< HEAD
              imgPath={My_Image1}

=======
              imgPath={cert1}
              
>>>>>>> 8228355a24bae015151ae7daf98cbce4d2de3eb6
            />
          </Col>

          <Col md={4} className="certificate-card">
            <CertificateCard
              imgPath={cert2}
<<<<<<< HEAD

=======
              
            />
          </Col>

          <Col md={4} className="certificate-card">
            <CertificateCard
              imgPath={cert3}
             
>>>>>>> 8228355a24bae015151ae7daf98cbce4d2de3eb6
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Certificates;
