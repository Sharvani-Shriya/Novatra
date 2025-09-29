import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Image from 'react-bootstrap/Image';

const teamsData = [
    {
        id: 1,
        image: require("../assets/images/team1.jpg"),
        fbLink: "https://www.facebook.com/",
        twitterLink: "https://www.twitter.com/",
        linkedinLink: "https://www.linkedin.com/",
        name: "Daniel Lee",
        designation: "Data Analyst",
        description:
            "Transforms raw data into actionable insights through advanced analytics, reporting, and visualization techniques."
    },
    {
        id: 2,
        image: require("../assets/images/team2.jpg"),
        fbLink: "https://www.facebook.com/",
        twitterLink: "https://www.twitter.com/",
        linkedinLink: "https://www.linkedin.com/",
        name: "Michael Brown",
        designation: "Backend Developer",
        description:
            "Experienced in creating scalable server-side solutions with expertise in Node.js, Python, and database optimization."
    },
    {
        id: 3,
        image: require("../assets/images/team3.jpg"),
        fbLink: "https://www.facebook.com/",
        twitterLink: "https://www.twitter.com/",
        linkedinLink: "https://www.linkedin.com/",
        name: "Sophia Davis",
        designation: "UI/UX Designer",
        description:
            "Crafts intuitive and visually engaging interfaces focused on enhancing user experience and accessibility."
    },
    {
        id: 4,
        image: require("../assets/images/team4.jpg"),
        fbLink: "https://www.facebook.com/",
        twitterLink: "https://www.twitter.com/",
        linkedinLink: "https://www.linkedin.com/",
        name: "James Wilson",
        designation: "Project Manager",
        description:
            "Leads teams with Agile methodologies, ensuring projects are delivered on time, within scope, and with strong collaboration."
    },
    {
        id: 5,
        image: require("../assets/images/team5.jpg"),
        fbLink: "https://www.facebook.com/",
        twitterLink: "https://www.twitter.com/",
        linkedinLink: "https://www.linkedin.com/",
        name: "Emma Martinez",
        designation: "Content Strategist",
        description:
            "Develops impactful content strategies that strengthen brand presence, drive engagement, and support SEO performance."
    },
    {
        id: 6,
        image: require("../assets/images/team6.jpg"),
        fbLink: "https://www.facebook.com/",
        twitterLink: "https://www.twitter.com/",
        linkedinLink: "https://www.linkedin.com/",
        name: "Alice Johnson",
        designation: "Frontend Developer",
        description:
            "Specializes in building responsive, user-friendly web applications with modern frameworks and clean design principles."
    },
    {
        id: 7,
        image: require("../assets/images/team7.jpg"),
        fbLink: "https://www.facebook.com/",
        twitterLink: "https://www.twitter.com/",
        linkedinLink: "https://www.linkedin.com/",
        name: "Olivia Taylor",
        designation: "Marketing Specialist",
        description:
            "Plans and executes digital marketing campaigns, leveraging social media, email, and SEO to maximize reach."
    },
    {
        id: 8,
        image: require("../assets/images/team8.jpg"),
        fbLink: "https://www.facebook.com/",
        twitterLink: "https://www.twitter.com/",
        linkedinLink: "https://www.linkedin.com/",
        name: "David Smith",
        designation: "SEO Expert",
        description:
            "Helps businesses improve online visibility through keyword research, on-page optimization, and strategic SEO campaigns."
    }
];

export default function AppTeams() {
    return <section id="teams" className='block teams-block'>
        <Container fluid>
            <div className='title-holder'>
                <h2>Our Team</h2>
                <div className='subtitle'>Some Of Our Experts</div>
            </div>
            <Row>
                {
                    teamsData.map((teams) => {
                        return (
                            <Col sm={3} key={teams.id}>
                                <div className="image">
                                    <Image src={teams.image} />
                                    <div className='overlay'>
                                        <div className="socials">
                                            <ul>
                                                <li><a href={teams.fbLink}><i className="fab fa-facebook-f"></i></a></li>
                                                <li><a href={teams.twitterLink}><i className="fab fa-twitter"></i></a></li>
                                                <li><a href={teams.linkedinLink}><i className="fab fa-linkedin-in"></i></a></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                <div className="content">
                                    <h3>{teams.name}</h3>
                                    <span className="designation">{teams.designation}</span>
                                    <p>{teams.description}</p>
                                </div>
                            </Col>
                        )
                    })
                }
            </Row>
        </Container>
    </section>
}