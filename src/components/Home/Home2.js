import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Tilt from "react-parallax-tilt";
import { AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";


function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col  className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple">INTRODUCE</span> MYSELF
            </h1>
            <p className="home-about-body">
              I am a Computer Science undergraduate at NIT Uttarakhand with a
              strong interest in building meaningful and impactful technology
              solutions.
              <br />
              <br />
              I am proficient in
              <i>
                <b className="purple"> C++,React,JavaScript</b>
              </i>
              , with experience in
              <i>
                <b className="purple"> Node.js</b>
              </i> and
              <i>
                <b className="purple"> MERN stack development</b>
              </i>{" "}.

              
              <br />
              <br />
              My interests include
              <i>
                <b className="purple"> Web Development</b>
              </i>
              , creating modern web applications, and exploring
              <i>
                <b className="purple"> Machine Learning</b>
              </i>{" "}
              with tools like
              <i>
                <b className="purple"> TensorFlow</b>
              </i>{" "}
              and
              <i>
                <b className="purple"> Scikit-Learn</b>
              </i>.
              <br />
              <br />
              I have built projects such as
              <i>
                <b className="purple"> CloseConnect</b>
              </i>
              , a secure video meeting app with
              <i>
                <b className="purple"> WebRTC</b>
              </i>
              , and
              <i>
                <b className="purple"> Evkarya</b>
              </i>
              , an event management platform with vendor bookings.
              <br />
              <br/>
              I also enjoy working collaboratively, having led and organized
              events as part of the
              <i>
                <b className="purple"> Literary Club</b>
              </i>{" "}
              and
              <i>
                <b className="purple"> Alumni Association Cell</b>
              </i>{" "}
              at NIT Uttarakhand.
            </p>
          </Col>

          
        </Row>

        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect</span> with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/Sadhna2"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://linkedin.com/in/sadhna-gupta-041876290"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
