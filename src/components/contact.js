import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';


export default function AppContact() {
    return (
        <section id="contact" className="block contact-block">
            <Container fluid>
                <div className="title-holder">
                    <h2>Contact Us</h2>
                    <div className="subtitle">
                        Connect with Us
                    </div>
                </div>
                <Form>
                    <Row>
                        <Col sm={4}>
                            <Form.Control type="text" placeholder="Enter your Name" required />
                        </Col>
                        <Col sm={4}>
                            <Form.Control type="email" placeholder="Enter your Email ID" required />
                        </Col>
                        <Col sm={4}>
                            <Form.Control type="tel" placeholder="Enter your Contact Number" required />
                        </Col>
                    </Row>
                    <Row>
                        <Col sm={12}>
                            <Form.Control as="textarea" placeholder="Enter your message..." />
                        </Col>
                    </Row>
                    <div className='btn-holder mb-4'>
                        <Button type="submit">Submit</Button>
                    </div>
                </Form>
            </Container>
            <div className='google-map'>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28035.403189776538!2d77.10009425!3d28.556986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1b85fc2a2d89%3A0xbef376182c43ed9d!2sIndira%20Gandhi%20International%20Airport!5e0!3m2!1sen!2sin!4v1759106644496!5m2!1sen!2sin"
                    title="Airport" width="600" height="450" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
            <Container fluid>
                <div className='contact-info'>
                    <Container className="my-5">
                        <ul className="list-unstyled d-flex justify-content-around text-center">
                            <li className="d-flex flex-column align-items-center">
                                <a href="mailto:shanaya12698@gmail.com" className="mb-2">
                                    <i className="fas fa-envelope fa-2x"></i>
                                </a>
                                <span>shanaya12698@gmail.com</span>
                            </li>
                            <li className="d-flex flex-column align-items-center">
                                <a href="tel:+919876543210" className="mb-2">
                                    <i className="fas fa-phone fa-2x"></i>
                                </a>
                                <span>9876543210</span>
                            </li>

                            <li className="d-flex flex-column align-items-center">
                                <i className="fas fa-map-marker-alt fa-2x mb-2"></i>
                                <span>Delhi, NCR</span>
                            </li>
                        </ul>
                    </Container>
                </div>
            </Container>
        </section>
    );
}