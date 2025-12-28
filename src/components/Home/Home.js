import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Home2 from "./Home2";
import Type from "./Type";
import PersonalProfile from '../../Assets/avatat.jpg';

function Home() {
  return (
    <section>
      <Container fluid className="home-section" id="home">
     

        <Container className="home-content">
          <Row className="align-items-center">
            <Col md={6} className="home-header ">
              <h1 style={{ paddingBottom: 15 }} className="heading">
                Hi There!{" "}
                <span className="wave" role="img" aria-label="wave">
                  👋🏻
                </span>
              </h1>

              <h1 className="heading-name">
                I'M
                <strong className="main-name"> SADHNA GUPTA</strong>
              </h1>
              <div style={{ padding: 20, textAlign: "left" }}></div>
              <div className="typewriter-wrapper">
                <Type />
              </div>
            </Col>

            <Col md={6} style={{ paddingBottom: 20 }} className="text-center">
              <div className="myimg">
                <img
                src={PersonalProfile}
                alt="Home Illustration"
                className="img-fluid home-img"
              />
              </div>
            </Col>
          </Row>
        </Container>
      </Container>
      <Home2 />
    </section>
  );
}

export default Home;
