import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  SiVisualstudiocode,
  SiPostman,
<<<<<<< HEAD
  SiSwagger,
  SiEclipseide,
  SiHibernate,
=======
  SiSlack,
  SiVercel,
  SiMacos,
>>>>>>> 8228355a24bae015151ae7daf98cbce4d2de3eb6
} from "react-icons/si";

function Toolstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons">
<<<<<<< HEAD
=======
        <SiMacos />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
>>>>>>> 8228355a24bae015151ae7daf98cbce4d2de3eb6
        <SiVisualstudiocode />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiPostman />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
<<<<<<< HEAD
        <SiSwagger />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiEclipseide />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiHibernate />
=======
        <SiSlack />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiVercel />
>>>>>>> 8228355a24bae015151ae7daf98cbce4d2de3eb6
      </Col>
    </Row>
  );
}

export default Toolstack;
