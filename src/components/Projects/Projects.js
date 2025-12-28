import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Evkarya from "../../Assets/Projects/Evkarya.png";
import VideoMeet from "../../Assets/Projects/VideoMeet.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Evkarya}
              isBlog={false}
              title="Evkarya – Event Management Platform"
              description="A full-stack MERN-based event management platform where users can book vendors, vendors can confirm bookings and complete orders. Includes email notifications, order status handling, and automatic date blocking."
              ghLink="https://github.com/Sadhna2/Evkarya_Event_Management"
              demoLink="https://spiffy-squirrel-74422d.netlify.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={VideoMeet}
              isBlog={false}
              title="Video Meeting App"
              description="A real-time video conferencing application built using React, WebRTC, and Socket.io. Features include video/audio calls, real-time group chat with unread count, screen sharing, and meeting code validation."
              ghLink="https://github.com/Sadhna2/Video-Meeting-App"
              //demoLink=""
            />
          </Col>

          
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;