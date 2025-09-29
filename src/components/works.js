import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Image from 'react-bootstrap/Image';
import Pagination from 'react-bootstrap/Pagination';

const worksData = [
    {
        id: 1,
        link: "/projects/lonely-path",
        image: require("../assets/images/img2.jpg"),
        title: "Lonely Path",
        subtitle: "Web Design",
    },
    {
        id: 2,
        link: "/projects/photographer-girl",
        image: require("../assets/images/img3.jpg"),
        title: "Photographer Girl",
        subtitle: "Branding",
    },
    {
        id: 3,
        link: "/projects/the-difference",
        image: require("../assets/images/img4.jpg"),
        title: "The Difference",
        subtitle: "Web Design",
    },
    {
        id: 4,
        link: "/projects/nature-patterns",
        image: require("../assets/images/img5.jpg"),
        title: "Nature Patterns",
        subtitle: "Branding",
    },
    {
        id: 5,
        link: "/projects/innovation-hub",
        image: require("../assets/images/img6.jpg"),
        title: "Innovation Hub",
        subtitle: "Tech Startup",
    },
    {
        id: 6,
        link: "/projects/winter-sonata",
        image: require("../assets/images/img7.jpg"),
        title: "Winter Sonata",
        subtitle: "Web Design",
    },
    {
        id: 7,
        link: "/projects/lonely-path-2",
        image: require("../assets/images/img8.jpg"),
        title: "Lonely Path",
        subtitle: "Branding",
    },
    {
        id: 8,
        link: "/projects/appreciation",
        image: require("../assets/images/img9.jpg"),
        title: "Appreciation",
        subtitle: "Photography",
    },
    {
        id: 9,
        link: "/projects/happy-days",
        image: require("../assets/images/img10.jpg"),
        title: "Happy Days",
        subtitle: "Web Design",
    },
];

let active = 2;
let items = [];
for (let number = 1; number <= 5; number++) {
    items.push(
        <Pagination.Item key={number} active={number === active}>
            {number}
        </Pagination.Item>,
    );
}

export default function AppWorks() {
    return (
        <section id="works" className="block works-block">
            <Container fluid>
                <div className='title-holder'>
                    <h2>Our Works</h2>
                    <div className="subtitle">Our Awesome works</div>
                </div>
                <Row className="portfoliolist">
                    {
                        worksData.map((works) => {
                            return (
                                <Col sm={4} id={works.id} key={works.id}>
                                    <div className='portfolio-wrapper'>
                                        <a href={works.link}>
                                            <Image src={works.image} />
                                            <div className='label text-center'>
                                                <h3>{works.title}</h3>
                                                <p>{works.subtitle}</p>
                                            </div>
                                        </a>
                                    </div>
                                </Col>
                            );
                        })
                    }
                </Row>
                <div>
                    <Pagination>{items}</Pagination>
                    <br />
                </div>
            </Container>
        </section>
    );
}