import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';

const blogData = [
    {
        id: 1,
        image: require("../assets/images/blog1.jpg"),
        time: "15 Nov 2016",
        title: "How Coffee Brands Sell Online",
        description:
            "See how independent coffee shops are creating online stores to attract loyal customers and grow sales globally.",
        link: "https://supliful.com/blog/how-to-sell-coffee-online-without-inventory",
    },
    {
        id: 2,
        image: require("../assets/images/blog2.jpg"),
        time: "10 Nov 2016",
        title: "Design Tips for Online Stores",
        description:
            "A clean and modern design boosts customer trust. Learn the best UI strategies for building a high-converting e-commerce site.",
        link: "https://www.shopify.com/in",
    },
    {
        id: 3,
        image: require("../assets/images/blog3.jpg"),
        time: "07 Nov 2016",
        title: "Boost Sales with Seasonal Campaigns",
        description:
            "Discover how online retailers turn holidays and special events into massive sales opportunities using smart promotions.",
        link: "https://fastercapital.com/articles/5-Seasonal-marketing-campaigns-to-boost-sales-in-2025.html",
    },
];


export default function AppBlog() {
    return (
        <section id="blog" className="block blog-block">
            <Container fluid>
                <div className='title-holder'>
                    <h2>Latest from Blog</h2>
                    <div className='subtitle'>Get our Latest News from the Blog</div>
                </div>
                <Row>
                    {
                        blogData.map(blog => {
                            return (
                                <Col sm={4} className='d-flex' key={blog.id}>
                                    <div className='holder'>
                                        <Card className='flex-fill'>
                                            <Card.Img variant="top" src={blog.image} />
                                            <Card.Body>
                                                <time>{blog.time}</time>
                                                <Card.Title>{blog.title}</Card.Title>
                                                <Card.Text>
                                                    {blog.description}
                                                </Card.Text>
                                                <a href={blog.link} className='btn btn-primary'>Read More</a>
                                            </Card.Body>
                                        </Card>
                                    </div>
                                </Col>
                            )
                        })
                    }
                </Row>
            </Container>
        </section>
    );
}