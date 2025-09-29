import Container from 'react-bootstrap/Container';
import Carousel from 'react-bootstrap/Carousel';

var testimonialsData = [
    {
        id: 1,
        name: "John Wills",
        description:
            "Working with this startup has been an amazing journey. The team is supportive, innovative, and always pushes me to learn and grow.",
        designation: "Manager",
    },
    {
        id: 2,
        name: "Jasmine Perry",
        description:
            "I really enjoy the work culture here. Everyone is motivated to contribute ideas, and collaboration makes solving problems much easier.",
        designation: "Accountant",
    },
    {
        id: 3,
        name: "Rocky Johnson",
        description:
            "As a leader, I’ve seen how dedicated the team is to delivering value to clients. The passion and creativity are what make this company special.",
        designation: "CEO",
    },
];

export default function AppTestimonial() {
    return <section id="testimonials" className='testimonials-block'>
        <Container fluid>
            <div className='title-holder'>
                <h2>Client Testimonial</h2>
                <div className='subtitle'>What Clients say about Us</div>
            </div>
            <Carousel data-bs-theme="dark" controls={true}>
                {
                    testimonialsData.map(testimonials => {
                        return <Carousel.Item key={testimonials.id}>
                            <blockquote>
                                <p>{testimonials.description}</p>
                                <cite>
                                    <span className="name">{testimonials.name}</span>
                                    <span className="designation">{testimonials.designation}</span>
                                </cite>
                            </blockquote>
                        </Carousel.Item>
                    })
                }

            </Carousel>

        </Container>
    </section>
}