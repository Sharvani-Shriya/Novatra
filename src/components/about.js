import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap/Image";
import img1 from "../assets/images/img1.jpg";
import ProgressBar from 'react-bootstrap/ProgressBar';

export default function AppAbout() {
    const html = 60;
    const resp = 80;
    const photo = 75;
  return (
    <section id="about" className="block about-block">
      <Container fluid>
        <div className="title-holder">
          <h2>About US</h2>
          <div className="subtitle">Learn More about Us</div>
        </div>
        <Row>
          <Col>
            <Image src={img1}></Image>
          </Col>
          <Col>
            <p>
              Novatra is a next-generation tech startup focused on crafting
              intelligent, scalable, and user-centric solutions. Our mission is
              simple: to bridge innovation with real-world impact.
            </p>
              <p>
              Our vision: A future where technology doesn’t feel complex but
              natural, empowering individuals and businesses alike to achieve
              more with less effort.
            </p>
            <div className="progress-block">
                <h4>HTML/ CSS/ JAVASCRIPT</h4>
                <ProgressBar now={html} label={`${html}%`} />
            </div>
            <div className="progress-block">
                <h4>RESPONSIVE</h4>
                <ProgressBar now={resp} label={`${resp}%`} />
            </div>
            <div className="progress-block">
                <h4>PHOTOSHOP</h4>
                <ProgressBar now={photo} label={`${photo}%`} />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
