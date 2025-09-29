import Carousel from 'react-bootstrap/Carousel';

var heroData = [
  {
    id: 1,
    image: require("../assets/images/img-hero1.jpg"),
    title: "Design That Elevates Your Brand",
    description:
      "At Novatra, we create sleek, responsive, and user-focused designs that go beyond visuals. Our goal is to craft digital experiences that capture attention, drive engagement, and represent your brand with impact.",
    link: "https://www.novatra.com/design",
  },
  {
    id: 2,
    image: require("../assets/images/img-hero2.jpg"),
    title: "Building the Future with Innovation",
    description:
      "From startups to enterprises, Novatra helps you plan, build, and scale with cutting-edge technology solutions. Whether it’s web, mobile, or cloud, we deliver digital products that prepare you for tomorrow.",
    link: "https://www.novatra.com/solutions",
  },
  {
    id: 3,
    image: require("../assets/images/img-hero3.jpg"),
    title: "Experience the Novatra Difference",
    description:
      "We blend creativity with technology to deliver solutions that truly make a difference. At Novatra, every project is built to inspire growth, efficiency, and long-term success.",
    link: "https://www.novatra.com/about",
  },
]


export default function AppHero() {
    return (
        <section id="home" className='hero-block'>
            <Carousel data-bs-theme="dark">
                {
                    heroData.map(hero => {
                        return (
                            <Carousel.Item key={hero.id}>
                                <img
                                    className="d-block w-100"
                                    src={hero.image} alt={"Slide"+hero.id}
                                />
                                <Carousel.Caption>
                                    <h5>{hero.title}</h5>
                                    <p>{hero.description}</p>
                                    <a className='btn btn-primary' href={hero.link}>Learn More<i className="fas fa-chevron-right"></i></a>
                                </Carousel.Caption>
                            </Carousel.Item>
                        )
                    })
                }

            </Carousel>
        </section>
    )
}

