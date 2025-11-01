import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import leaf from "../../Assets/Projects/leaf.png";
import emotion from "../../Assets/Projects/emotion.png";
import HRManagement from "../../Assets/Projects/HR Mangement.png";
import QuekEat from "../../Assets/Projects/QuekEat.png";
import suicide from "../../Assets/Projects/suicide.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Major Project Work</strong>
        </h1>
        <p style={{ color: "white" }}>
          Recent Major Projects highlighting my full-stack development experience.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={QuekEat}
              isBlog={false}
              title="QuickEats – Food Delivery App"
              description="Java, Spring Boot, React.js, MySQL Built a full-stack food delivery platform with real-time order tracking, secure payments, and optimized APIs for faster performance. Designed a modern, responsive UI using Tailwind CSS and React Router."
              ghLink="https://github.com/AftabAlam007"
              demoLink="https://quick-eats-demo.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={HRManagement}
              isBlog={false}
              title="WorkBridge – HR Management System"
              description="React.js, Spring Boot, MySQL, Tailwind CSS Developed a scalable HR management system for employee records, payroll, and attendance. Implemented role-based access with Spring Security and JWT, optimized React performance, and integrated RESTful APIs for smooth client–server communication."
              ghLink="https://github.com/AftabAlam007"
              demoLink="https://hr-management-system-demo.vercel.app/"
            />
          </Col>
        </Row>
        <h1 className="project-heading">
          My <strong className="purple">Mini Projects </strong>
        </h1>
        <p style={{ color: "white" }}>
          A collection of my recent mini projects showcasing hands-on learning, experimentation, and problem-solving with modern web and Java technologies.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={leaf}
              isBlog={false}
              title="Plant AI"
              description="Used the plant disease dataset from Kaggle and trained a image classifer model using 'PyTorch' framework using CNN and Transfer Learning with 38 classes of various plant leaves. The model was successfully able to detect diseased and healthy leaves of 14 unique plants. I was able to achieve an accuracy of 98% by using Resnet34 pretrained model."
              ghLink="https://github.com/AftabAlam007"
              demoLink=""
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={suicide}
              isBlog={false}
              title="Ai For Social Good"
              description="Using 'Natural Launguage Processing' for the detection of suicide-related posts and user's suicide ideation in cyberspace  and thus helping in sucide prevention."
              ghLink="https://github.com/AftabAlam007"

            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={emotion}
              isBlog={false}
              title="Face Recognition and Emotion Detection"
              description="Trained a CNN classifier using 'FER-2013 dataset' with Keras and tensorflow backened. The classifier sucessfully predicted the various types of emotions of human. And the highest accuracy obtained with the model was 60.1%.
              Then used Open-CV to detect the face in an image and then pass the face to the classifer to predict the emotion of a person."
              ghLink="https://github.com/AftabAlam007"

            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
