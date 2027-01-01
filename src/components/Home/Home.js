import React from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col } from "reactstrap";

// News list on the Home page, newest first. Add a new item at the top.
const news = [
  {
    date: "Nov 2026",
    text: (
      <>
        Mista, a fast and lightweight semi-dense feature matcher, was accepted at the CALIPOSE workshop at WACV 2027.
      </>
    ),
  },
  {
    date: "Fall 2026",
    text: (
      <>
        Teaching assistant for CS 320, Algorithms: Theory and Practice.
      </>
    ),
  },
  {
    date: "Spring 2026",
    text: <>Teaching assistant for CT 303, Advanced Python.</>,
  },
  {
    date: "Oct 2025",
    text: (
      <>
        Our paper on recognising oil and gas infrastructure in satellite imagery was published in the International Journal of Applied Earth Observation and Geoinformation.
      </>
    ),
  },
  {
    date: "2024",
    text: (
      <>
        Paper on scaling aircraft methane surveys to basin emission estimates published in Environmental Science & Technology.
      </>
    ),
  },
];

function HomePage() {
  return (
    <>
      <div className="section" style={{ backgroundColor: "white" }}>
        <div className="aboutpagebackground">
          <Container>
            <div style={{ marginTop: "10%" }}>
              <div className="owner">
                <div className="avatar">
                  <img
                    alt="Sonu Dileep"
                    className="img-circle img-no-padding img-responsive"
                    src={require("assets/images/sonu.JPG")}
                  />
                </div>
                <div className="name">
                  <h4 className="title">
                    Sonu Dileep <br />
                  </h4>
                  <h6 className="description">
                    PhD Student, Computer Science, Colorado State University
                  </h6>
                </div>
              </div>
              <Row>
                <Col className="ml-auto mr-auto" md="8">
                  <p style={{ textAlign: "justify" }}>
                    Hi, I'm Sonu, a Computer Science PhD student at Colorado State University advised by{" "}
                    <a href="https://sites.google.com/view/nathanieltblanchard" className="linkc">Nate Blanchard</a>
                    . I work on computer vision models that are small and fast. My current research is on feature matching.
                  </p>
                  <p style={{ textAlign: "justify" }}>
                    Before this, I worked with Dan Zimmerle at the CSU Energy Institute on detecting oil and gas infrastructure in satellite imagery for methane emission studies, and on estimating flare smoke opacity from video. I completed my Masters in Computer Engineering at CSU under{" "}
                    <a href="https://www.cs.colostate.edu/~ross/" className="linkc">Ross Beveridge</a>
                    . See my <Link to="/publications" className="linkc">publications</Link>.
                  </p>
                  <h5
                    style={{
                      textAlign: "left",
                      color: "#495871",
                      borderBottom: "1px solid lightgray",
                      paddingBottom: "0.3rem",
                      marginTop: "2rem",
                    }}
                  >
                    News
                  </h5>
                  <ul style={{ listStyle: "none", paddingLeft: 0, textAlign: "left" }}>
                    {news.map((item) => (
                      <li
                        key={item.date}
                        style={{ display: "flex", gap: "1rem", margin: "0.55rem 0" }}
                      >
                        <span style={{ minWidth: "6.5rem", fontWeight: 600, color: "#495871" }}>
                          {item.date}
                        </span>
                        <span>{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </Col>
              </Row>
              <br />
            </div>
          </Container>
        </div>
      </div>
    </>
  );
}

export default HomePage;
