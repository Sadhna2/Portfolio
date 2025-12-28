import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hello! I'm <span className="purple">Sadhna Gupta</span> from <span className="purple">Satna Madhya Pradesh,India</span>.
            <br />I am a passionate Full Stack Developer specializing in the MERN stack, with experience in building secure, real-time, and user-friendly web applications.
            <br />
            <br />
            My interests also include Machine Learning and Algorithmic Problem Solving.
            <br />
            <br />
            When I'm not coding, here are a few things I love to do:
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Exploring New Tech
            </li>
            <li className="about-activity">
              <ImPointRight /> Travelling
            </li>
            
            
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Passionate about learning, solving real problems, and building apps that work."
          </p>
          <footer className="blockquote-footer">Sadhna</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
