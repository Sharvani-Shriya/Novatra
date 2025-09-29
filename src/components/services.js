import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

const servicesData = [
  {
    id: 1,
    icon: "fas fa-clone",
    title: "Responsive Design",
    description:
      "At Novatra, we craft websites and apps that seamlessly adapt to any device. From mobile to desktop, our designs ensure your users enjoy a smooth, consistent, and engaging experience everywhere.",
  },
  {
    id: 2,
    icon: "fas fa-snowflake",
    title: "Creative Design",
    description:
      "We believe design is more than just looks—it’s about storytelling. Novatra delivers fresh, creative, and modern designs that reflect your brand’s personality while keeping users hooked.",
  },
  {
    id: 3,
    icon: "fas fa-plug",
    title: "SEO Optimized",
    description:
      "A great product deserves to be found. Our solutions at Novatra are built with SEO in mind, helping your business rank higher, attract traffic, and convert visitors into loyal customers.",
  },
  {
    id: 4,
    icon: "fas fa-desktop",
    title: "Retina Ready",
    description:
      "Sharp, pixel-perfect, and future-ready. Novatra designs are retina-ready, ensuring stunning visuals with crisp details on high-resolution screens for a premium user experience.",
  },
  {
    id: 5,
    icon: "fas fa-trophy",
    title: "Browser Compatibility",
    description:
      "We guarantee performance without limits. Novatra products are fully tested across all major browsers, ensuring your users get the same powerful experience—no matter how they connect.",
  },
  {
    id: 6,
    icon: "fas fa-life-ring",
    title: "Customer Support",
    description:
      "Technology is only as good as the people behind it. Novatra provides dedicated customer support to help you every step of the way, making sure your digital journey is stress-free.",
  },
]

export default function AppServices() {
    return (
        <section id="services" className='block services-block'>
            <Container fluid>
                <div className="title-holder">
                    <h2>Our Services</h2>
                    <div className="subtitle">
                        Services we provide
                    </div>
                </div>
                <Row>
                    {
                        servicesData.map(services=>{
                            return(
                                <Col sm={4} className='holder' key={services.id}>
                                <div className='icon'><i className={services.icon}></i></div>
                                <h3>{services.title}</h3>
                                <p>{services.description}</p>
                                </Col>
                            )
                        })
                    }
                </Row>
            </Container>
        </section>
    )
}